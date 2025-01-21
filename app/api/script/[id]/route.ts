import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const token = req.headers.get('Authorization')?.replace('Bearer ', '')
    if (!token) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const script = await prisma.vms_script.delete({
      where: {
        id: params.id
      }
    })

    return NextResponse.json(script)
  } catch (error) {
    console.error('[SCRIPT_DELETE]', error)
    return new NextResponse('Internal Error', { status: 500 })
  }
}
