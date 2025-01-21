import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    // 获取所有topic
    const topics = await prisma.vms_topic.findMany({
      orderBy: {
        cjsj: 'desc'
      }
    })
    return NextResponse.json(topics)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || '获取话题失败' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const newTopic = await prisma.vms_topic.create({
      data: {
        ...body,
        id: crypto.randomUUID() // 生成UUID
      }
    })
    return NextResponse.json(newTopic, { status: 201 })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || '创建话题失败' },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const updatedTopic = await prisma.vms_topic.update({
      where: { id: body.id },
      data: body
    })
    return NextResponse.json(updatedTopic)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || '更新话题失败' },
      { status: 500 }
    )
  }
}
