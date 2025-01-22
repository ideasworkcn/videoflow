import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { getUser } from '@/lib/authUtils'
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
    try {
      const userid = await getUser(request)
      if (!userid || userid instanceof NextResponse) {
        return userid || NextResponse.json(
          { error: '未授权或登录信息过期，请登录' },
          { status: 401 }
        )
      }

      const { id } = params
      
      // 先查询话题所属用户
      const topic = await prisma.vms_topic.findUnique({
        where: { id }
      })
      
      if (!topic) {
        return NextResponse.json(
          { error: '未找到话题' },
          { status: 404 }
        )
      }
      
      // 检查当前用户是否有权限删除
      if (topic.user_id !== userid) {
        return NextResponse.json(
          { error: '无权删除他人话题' },
          { status: 403 }
        )
      }

      await prisma.vms_topic.delete({
        where: { id }
      })
      return NextResponse.json({ message: '话题删除成功' })
    } catch (error: any) {
      return NextResponse.json(
        { error: error.message || '删除话题失败' },
        { status: 500 }
      )
    }
  }

  export async function GET(
    request: Request,
    { params }: { params: { id: string } }
  ) {
    try {
      const { id } = params
      
      const topic = await prisma.vms_topic.findUnique({
        where: { id }
      })
      
      if (!topic) {
        return NextResponse.json(
          { error: '未找到话题' },
          { status: 404 }
        )
      }
      
      return NextResponse.json(topic, { status: 200 })
    } catch (error: any) {
      return NextResponse.json(
        { error: error.message || '获取话题详情失败' },
        { status: 500 }
      )
    }
  }