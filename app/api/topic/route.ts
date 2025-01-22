import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import {getUser} from '@/lib/authUtils'

export async function GET(request: Request) {
  try {
    const userid = await getUser(request)
    if (!userid || userid instanceof NextResponse) {
      return userid || NextResponse.json(
        { error: '未授权或登录信息过期，请登录' },
        { status: 401 }
      )
    }

    // 只查询用户自己的topic
    const topics = await prisma.vms_topic.findMany({
      where: {
        user_id: userid
      },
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
    const userid = await getUser(request)
    if (!userid || userid instanceof NextResponse) {
      return userid || NextResponse.json(
        { error: '未授权或登录信息过期，请登录' },
        { status: 401 }
      )
    }
    
    const body = await request.json()
    const newTopic = await prisma.vms_topic.create({
      data: {
        ...body,
        id: crypto.randomUUID(), // 生成UUID
        user_id: userid // 保存用户ID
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
    const userid = await getUser(request)
    if (!userid || userid instanceof NextResponse) {
      return userid || NextResponse.json(
        { error: '未授权或登录信息过期，请登录' },
        { status: 401 }
      )
    }

    const body = await request.json()
    
    if (body.user_id !== userid) {
      return NextResponse.json(
        { error: '无权修改他人话题' },
        { status: 403 }
      )
    }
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
