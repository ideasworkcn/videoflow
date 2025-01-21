import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// DELETE delete a copy
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    
    // First delete all scripts associated with this copy
    await prisma.vms_script.deleteMany({
      where: {
        copy_id: id
      }
    })
    
    // Then delete the copy itself
    await prisma.vms_copy.delete({
      where: {
        id
      }
    })
    
    return NextResponse.json({ message: 'Copy deleted successfully' }, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete copy' },
      { status: 500 }
    )
  }
}

// GET get a single copy by ID
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    
    const copy = await prisma.vms_copy.findUnique({
      where: {
        id
      }
    })
    
    if (!copy) {
      return NextResponse.json(
        { error: 'Copy not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(copy, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch copy' },
      { status: 500 }
    )
  }
}
