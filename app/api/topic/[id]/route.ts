import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { getUser } from '@/lib/authUtils'

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
): Promise<Response> {
  try {
    const userid = await getUser(request)
    if (!userid) {
      return new Response(
        JSON.stringify({ error: '未授权或登录信息过期，请登录' }),
        { status: 401 }
      )
    }
    if (userid instanceof NextResponse) {
      return userid
    }

    const { id } = params
    
    const topic = await prisma.vms_topic.findUnique({
      where: { id }
    })
    
    if (!topic) {
      return new Response(
        JSON.stringify({ error: '未找到话题' }),
        { status: 404 }
      )
    }
    
    if (topic.user_id !== userid) {
      return new Response(
        JSON.stringify({ error: '无权删除他人话题' }),
        { status: 403 }
      )
    }

    await prisma.vms_topic.delete({
      where: { id }
    })
    return new Response(
      JSON.stringify({ message: '话题删除成功' }),
      { status: 200 }
    )
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message || '删除话题失败' }),
      { status: 500 }
    )
  }
}

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
): Promise<Response> {
  try {
    const { id } = params
    
    const topic = await prisma.vms_topic.findUnique({
      where: { id }
    })
    
    if (!topic) {
      return new Response(
        JSON.stringify({ error: '未找到话题' }),
        { status: 404 }
      )
    }
    
    return new Response(
      JSON.stringify(topic),
      { status: 200 }
    )
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message || '获取话题详情失败' }),
      { status: 500 }
    )
  }
}