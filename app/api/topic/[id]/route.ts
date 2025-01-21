import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
    try {
      const { id } = params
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