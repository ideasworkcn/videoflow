import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { VmsScript } from '@/types/Model'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const copy_id = searchParams.get('copy_id')
    console.log(copy_id)
    
    if (!copy_id) {
      return NextResponse.json({ error: 'Copy ID is required' }, { status: 400 })
    }

    const scripts = await prisma.vms_script.findMany({
      where: {
        copy_id: copy_id
      },
      orderBy: {
        pxh: 'asc'
      }
    })

    return NextResponse.json(scripts)
  } catch (error) {
    console.error('Error fetching scripts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch scripts' },
      { status: 500 }
    )
  }
}
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const scriptData: VmsScript = body

    const newScript = await prisma.vms_script.create({
      data: {
        ...scriptData,
        id: crypto.randomUUID(), // 生成 UUID
        finished: scriptData.finished || false
      }
    })

    return NextResponse.json(newScript, { status: 201 })
  } catch (error) {
    console.error('Error creating script:', error)
    return NextResponse.json(
      { error: 'Failed to create script' },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const scriptData: VmsScript = body

    if (!scriptData.id) {
      return NextResponse.json({ error: 'Script ID is required' }, { status: 400 })
    }

    const updatedScript = await prisma.vms_script.update({
      where: { id: scriptData.id },
      data: scriptData
    })

    return NextResponse.json(updatedScript)
  } catch (error) {
    console.error('Error updating script:', error)
    return NextResponse.json(
      { error: 'Failed to update script' },
      { status: 500 }
    )
  }
}
