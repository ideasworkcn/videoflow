import { NextResponse } from 'next/server'
import { VmsCopy } from '@/types/Model'
import prisma from '@/lib/prisma'
import { getUser } from '@/lib/authUtils'

export async function PUT(req: Request): Promise<Response> {
  try {
    const userid = await getUser(req)
    if (!userid) {
      return NextResponse.json(
        { error: '未授权或登录信息过期，请登录' },
        { status: 401 }
      )
    }
    if (userid instanceof NextResponse) {
      return userid
    }

    const copies: VmsCopy[] = await req.json()

    // 🔥 添加权限验证：检查所有文案是否属于当前用户
    const copyIds = copies.map(copy => copy.id)
    const existingCopies = await prisma.vms_copy.findMany({
      where: {
        id: { in: copyIds },
        user_id: userid  // 确保只能操作自己的文案
      },
      select: { id: true }
    })

    // 检查是否所有文案都属于当前用户
    if (existingCopies.length !== copies.length) {
      return NextResponse.json(
        { error: '无权修改他人文案' },
        { status: 403 }
      )
    }

    // 批量更新文案的pxh
    const updatePromises = copies.map(async (copy) => {
      await prisma.vms_copy.update({
        where: { 
          id: copy.id,
          user_id: userid  // 双重保险
        },
        data: {
          status: copy.status,
          pxh: copy.pxh
        }
      })
    })

    await Promise.all(updatePromises)

    return NextResponse.json({ message: '文案顺序更新成功' }, { status: 200 })
  } catch (error) {
    console.error('Error updating copy order:', error)
    return NextResponse.json(
      { error: '文案顺序更新失败' },
      { status: 500 }
    )
  }
}
