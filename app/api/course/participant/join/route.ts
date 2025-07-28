import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json()
    const { course_id, name, email, phone } = body

    if (!course_id || !name) {
      return NextResponse.json(
        { error: '课程ID和姓名是必填项' },
        { status: 400 }
      )
    }

    // 验证课程是否存在
    const course = await prisma.vms_course.findUnique({
      where: { id: course_id }
    })

    if (!course) {
      return NextResponse.json(
        { error: '课程不存在' },
        { status: 404 }
      )
    }

    // 获取客户端信息
    const userAgent = request.headers.get('user-agent') || ''
    const forwardedFor = request.headers.get('x-forwarded-for')
    const realIp = request.headers.get('x-real-ip')
    const ipAddress = forwardedFor?.split(',')[0] || realIp || 'unknown'
    const referer = request.headers.get('referer') || undefined

    // 创建或更新参与者记录
    const participant = await prisma.vms_course_participant.upsert({
      where: {
        // 使用复合唯一约束
        // 如果提供了email，使用email查找；否则使用phone
        course_id_email: email ? { course_id, email } : undefined,
        course_id_phone: phone ? { course_id, phone } : undefined,
      },
      update: {
        name,
        access_ip: ipAddress,
        user_agent: userAgent,
        access_source: referer,
        last_access_at: new Date(),
        is_registered: true,
      },
      create: {
        course_id,
        name,
        email,
        phone,
        access_ip: ipAddress,
        user_agent: userAgent,
        access_source: referer,
        is_registered: true,
        last_access_at: new Date(),
      },
    })

    // 更新课程参与人数
    await prisma.vms_course.update({
      where: { id: course_id },
      data: {
        participant_count: {
          increment: 1
        }
      }
    })

    // 创建访问记录
    await prisma.vms_course_access.create({
      data: {
        course_id,
        participant_id: participant.id,
        ip_address: ipAddress,
        user_agent: userAgent,
        referrer: referer,
      }
    })

    return NextResponse.json({
      success: true,
      participant_id: participant.id
    })
  } catch (error) {
    console.error('Error joining course:', error)
    return NextResponse.json(
      { error: '服务器错误', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}