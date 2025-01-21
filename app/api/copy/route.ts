import { NextResponse } from 'next/server'
import { VmsCopy } from '@/types/Model'
import prisma from '@/lib/prisma'

// GET all copies for a topic
export async function GET(
  request: Request,
  { params }: { params: { topic_id: string } }
) {
  try {
    const { searchParams } = new URL(request.url)
    const topicId = searchParams.get('topic_id') || params.topic_id
    
    if (!topicId) {
      return NextResponse.json(
        { error: 'Topic ID is required' },
        { status: 400 }
      )
    }

    const topicCopies = await prisma.vms_copy.findMany({
      where: {
        topic_id: topicId
      },
      select: {
        id: true,
        topic_id: true,
        title: true,
        intro: true,
        status: true,
        script_num: true,
        finished_script_num: true,
        cjsj: true,
        pxh: true
      },
      orderBy: {
        pxh: 'asc'
      }
    })
    
    return NextResponse.json(topicCopies, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch copies' },
      { status: 500 }
    )
  }
}
// POST create new copy
export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.topic_id) {
      return NextResponse.json(
        { error: 'Topic ID is required' },
        { status: 400 }
      )
    }
    if (!body.title) {
      return NextResponse.json(
        { error: 'Title is required' },
        { status: 400 }
      )
    }

    // Get the max pxh for the topic
    const maxPxhCopy = await prisma.vms_copy.findFirst({
      where: {
        topic_id: body.topic_id
      },
      orderBy: {
        pxh: 'desc'
      },
      select: {
        pxh: true
      }
    })

    const newPxh = (maxPxhCopy?.pxh || 0) + 1

    const newCopy = await prisma.vms_copy.create({
      data: {
        id: crypto.randomUUID(), // Add required id field
        topic_id: body.topic_id,
        title: body.title,
        intro: body.intro || '',
        status: '文案编辑中',
        script_num: 0,
        finished_script_num: 0,
        cjsj: new Date(),
        pxh: newPxh
      }
    })
    
    return NextResponse.json(newCopy, { status: 201 })
  } catch (error) {
    console.error('Error creating copy:', error)
    return NextResponse.json(
      { error: 'Failed to create copy' },
      { status: 500 }
    )
  }
}
// PUT update copy
export async function PUT(request: Request) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.id) {
      return NextResponse.json(
        { error: 'Copy object with ID is required' },
        { status: 400 }
      )
    }

    const updatedCopy = await prisma.vms_copy.update({
      where: {
        id: body.id
      },
      data: body
    })
    
    return NextResponse.json(updatedCopy, { status: 200 })
  } catch (error) {
    console.error('Error updating copy:', error)
    return NextResponse.json(
      { error: 'Failed to update copy' },
      { status: 500 }
    )
  }
}
