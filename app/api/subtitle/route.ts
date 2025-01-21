import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// 获取字幕历史记录
export async function GET(request: Request) {
  try {
    const subtitles = await prisma.vms_asr.findMany({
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
