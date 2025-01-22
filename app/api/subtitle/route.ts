import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getUser } from '@/lib/authUtils';
// 获取字幕历史记录
export async function GET(request: Request) {
  try {
    const userid = await getUser(request)
    if (!userid || userid instanceof NextResponse) {
      return userid || NextResponse.json(
        { error: '未授权或登录信息过期，请登录' },
        { status: 401 }
      )
    }
    const subtitles = await prisma.vms_asr.findMany({
      where: {
        userid: userid
      },
      orderBy: {
        create_time: 'desc',
      },
    });

    // Convert BigInt to string to prevent serialization errors
    const serializedSubtitles = subtitles.map(subtitle => ({
      ...subtitle,
      id: subtitle.id.toString(),
      task_id: subtitle.task_id?.toString() // Convert BigInt task_id to string
    }));

    return NextResponse.json(serializedSubtitles);
  } catch (error) {
    console.error('Failed to fetch subtitles:', error);
    return NextResponse.json(
      { error: 'Failed to fetch subtitles' },
      { status: 500 }
    );
  }
}
