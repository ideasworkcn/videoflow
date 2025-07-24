import prisma from '@/lib/prisma'

export type LimitType = 'ai_count' | 'voice_count' | 'copy_count' | 'topic_count' | 'script_count' | 'subtitle_count'
export type PlanType = 'free' | 'basic' | 'pro' | 'enterprise'

// 套餐配置
export const PLAN_LIMITS = {
  free: {
    ai_count_limit: 10,
    voice_count_limit: 5,
    copy_count_limit: 3,
    topic_count_limit: 2,
    script_count_limit: 5,
    subtitle_count_limit: 3,
    storage_limit: 100, // MB
  },
  basic: {
    ai_count_limit: 100,
    voice_count_limit: 50,
    copy_count_limit: 30,
    topic_count_limit: 20,
    script_count_limit: 50,
    subtitle_count_limit: 30,
    storage_limit: 1000, // MB
  },
  pro: {
    ai_count_limit: 500,
    voice_count_limit: 200,
    copy_count_limit: 100,
    topic_count_limit: 50,
    script_count_limit: 200,
    subtitle_count_limit: 100,
    storage_limit: 5000, // MB
  },
  enterprise: {
    ai_count_limit: -1, // 无限制
    voice_count_limit: -1,
    copy_count_limit: -1,
    topic_count_limit: -1,
    script_count_limit: -1,
    subtitle_count_limit: -1,
    storage_limit: -1,
  }
}

export async function resetToFreeUser(userId: string) {
  const freeLimits = PLAN_LIMITS.free
  await prisma.vms_user.update({
    where: { id: userId },
    data: {
      plan_type: 'free',
      plan_end_date: null,
      // 添加清除vip相关字段
      vip_type: null,
      vip_end_time: null,
      ...Object.fromEntries(
        Object.entries(freeLimits).map(([key, value]) => [key, value])
      )
    }
  })
}

export async function resetMonthlyUsage(userId: string) {
  const nextMonth = new Date()
  nextMonth.setMonth(nextMonth.getMonth() + 1)
  nextMonth.setDate(1)
  nextMonth.setHours(0, 0, 0, 0)

  await prisma.vms_user.update({
    where: { id: userId },
    data: {
      ai_count: 0,
      voice_count: 0,
      copy_count: 0,
      topic_count: 0,
      script_count: 0,
      subtitle_count: 0,
      monthly_reset_date: nextMonth
    }
  })
}

export async function checkUserLimit(
  userId: string, 
  limitType: LimitType
): Promise<{ allowed: boolean; currentCount: number; limit: number; planType: string }> {
  const user = await prisma.vms_user.findUnique({
    where: { id: userId },
    select: {
      ai_count: true,
      ai_count_limit: true,
      voice_count: true,
      voice_count_limit: true,
      copy_count: true,
      copy_count_limit: true,
      topic_count: true,
      topic_count_limit: true,
      script_count: true,
      script_count_limit: true,
      subtitle_count: true,
      subtitle_count_limit: true,
      plan_type: true,
      plan_end_date: true,
      monthly_reset_date: true
    }
  })

  if (!user) {
    throw new Error('用户不存在')
  }

  // 检查套餐是否过期
  const now = new Date()
  if (user.plan_end_date && now > user.plan_end_date) {
    await resetToFreeUser(userId)
    user.plan_type = 'free'
  }

  // 检查是否需要重置月度计数
  if (user.monthly_reset_date && now > user.monthly_reset_date) {
    await resetMonthlyUsage(userId)
  }

  const currentCount = (user as any)[limitType] || 0
  const limit = (user as any)[`${limitType}_limit`] || PLAN_LIMITS[user.plan_type as PlanType]?.[`${limitType}_limit`] || 0

  // -1 表示无限制
  const allowed = limit === -1 || currentCount < limit

  return {
    allowed,
    currentCount,
    limit,
    planType: user.plan_type || 'free'
  }
}

export async function incrementUserCount(
  userId: string,
  limitType: LimitType
) {
  await prisma.vms_user.update({
    where: { id: userId },
    data: {
      [limitType]: {
        increment: 1
      }
    }
  })
}

export async function upgradePlan(userId: string, planType: PlanType, durationMonths: number = 1) {
  const now = new Date()
  const endDate = new Date(now)
  endDate.setMonth(endDate.getMonth() + durationMonths)

  const planLimits = PLAN_LIMITS[planType]
  
  await prisma.vms_user.update({
    where: { id: userId },
    data: {
      plan_type: planType,
      plan_start_date: now,
      plan_end_date: endDate,
      // 添加vip相关字段
      vip_type: planType === 'free' ? null : planType,
      vip_end_time: planType === 'free' ? null : endDate,
      ...Object.fromEntries(
        Object.entries(planLimits).map(([key, value]) => [key, value])
      )
    }
  })
}