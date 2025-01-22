import { getUser } from "@/lib/authUtils";
import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/index.mjs";
import { match } from "ts-pattern";
import { NextResponse } from 'next/server';
// Create an OpenAI API client (that's edge friendly!)

// IMPORTANT! Set the runtime to edge: https://vercel.com/docs/functions/edge-functions/edge-runtime
export const runtime = "edge";

export async function POST(req: Request): Promise<Response> {
  const userid = await getUser(req)
  if (!userid || userid instanceof NextResponse) {
    return NextResponse.json(
      { error: '未授权或登录信息过期，请登录' },
      { status: 401 }
    )
  }

  
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: process.env.OPENAI_BASE_URL,
  });
  // Check if the OPENAI_API_KEY is set, if not return 400
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === "") {
    return new Response("Missing OPENAI_API_KEY - make sure to add it to your .env file.", {
      status: 400,
    });
  }

  const { prompt, option, command } = await req.json();
  // const messages = match(option)
  //   .with("continue", () => [
  //     {
  //       role: "system",
  //       content:
  //         "You are an AI writing assistant that continues existing text based on context from prior text. " +
  //         "Give more weight/priority to the later characters than the beginning ones. " +
  //         "Limit your response to no more than 200 characters, but make sure to construct complete sentences." +
  //         "Use Markdown formatting when appropriate.",
  //     },
  //     {
  //       role: "user",
  //       content: prompt,
  //     },
  //   ])
  //   .with("improve", () => [
  //     {
  //       role: "system",
  //       content:
  //         "You are an AI writing assistant that improves existing text. " +
  //         "Limit your response to no more than 200 characters, but make sure to construct complete sentences." +
  //         "Use Markdown formatting when appropriate.",
  //     },
  //     {
  //       role: "user",
  //       content: `The existing text is: ${prompt}`,
  //     },
  //   ])
  //   .with("shorter", () => [
  //     {
  //       role: "system",
  //       content:
  //         "You are an AI writing assistant that shortens existing text. " + "Use Markdown formatting when appropriate.",
  //     },
  //     {
  //       role: "user",
  //       content: `The existing text is: ${prompt}`,
  //     },
  //   ])
  //   .with("longer", () => [
  //     {
  //       role: "system",
  //       content:
  //         "You are an AI writing assistant that lengthens existing text. " +
  //         "Use Markdown formatting when appropriate.",
  //     },
  //     {
  //       role: "user",
  //       content: `The existing text is: ${prompt}`,
  //     },
  //   ])
  //   .with("fix", () => [
  //     {
  //       role: "system",
  //       content:
  //         "You are an AI writing assistant that fixes grammar and spelling errors in existing text. " +
  //         "Limit your response to no more than 200 characters, but make sure to construct complete sentences." +
  //         "Use Markdown formatting when appropriate.",
  //     },
  //     {
  //       role: "user",
  //       content: `The existing text is: ${prompt}`,
  //     },
  //   ])
  //   .with("zap", () => [
  //     {
  //       role: "system",
  //       content:
  //         "You area an AI writing assistant that generates text based on a prompt. " +
  //         "You take an input from the user and a command for manipulating the text" +
  //         "Use Markdown formatting when appropriate.",
  //     },
  //     {
  //       role: "user",
  //       content: `For this text: ${prompt}. You have to respect the command: ${command}`,
  //     },
  //   ])
  //   .run() as ChatCompletionMessageParam[];

  const messages = match(option)
  .with("continue", () => [
    {
      role: "system",
      content:
        "你是一个顶级Youtuber，能够创建吸引人们观看的视频文案，能够根据上下文继续现有文本。" +
        "给予文本后半部分更多的权重/优先级。" +
        "将回复限制在200个字符以内，但要确保构建完整的句子。" +
        "在适当的时候使用Markdown格式。",
    },
    {
      role: "user",
      content: prompt,
    },
  ])
  .with("improve", () => [
    {
      role: "system",
      content:
        "你是一个顶级Youtuber，能够创建吸引人们观看的视频口播文案，能够改进现有文本。" +
        "将回复限制在200个字符以内，但要确保构建完整的句子。" +
        "在适当的时候使用Markdown格式。",
    },
    {
      role: "user",
      content: `现有文本是：${prompt}`,
    },
  ])
  .with("shorter", () => [
    {
      role: "system",
      content:
        "你是一个顶级AI写作助手，能够缩短现有文本。" + 
        "在适当的时候使用Markdown格式。",
    },
    {
      role: "user",
      content: `现有文本是：${prompt}`,
    },
  ])
  .with("longer", () => [
    {
      role: "system",
      content:
        "你是一个顶级Youtuber，能够创建吸引人们观看的视频口播文案，能够扩展现有文本。" +
        "在适当的时候使用Markdown格式。",
    },
    {
      role: "user",
      content: `现有文本是：${prompt}`,
    },
  ])
  .with("fix", () => [
    {
      role: "system",
      content:
        "你是一个顶级Youtuber，能够创建吸引人们观看的视频口播文案，能够修复现有文本中的语法和拼写错误。" +
        "将回复限制在200个字符以内，但要确保构建完整的句子。" +
        "在适当的时候使用Markdown格式。",
    },
    {
      role: "user",
      content: `现有文本是：${prompt}`,
    },
  ])
  .with("zap", () => [
    {
      role: "system",
      content:
        "你是一个AI写作助手，能够根据提示生成文本。" +
        "你接收用户的输入和操作文本的命令。" +
        "在适当的时候使用Markdown格式。",
    },
    {
      role: "user",
      content: `对于这段文本：${prompt}。你必须遵守这个命令：${command}`,
    },
  ])
  .run() as ChatCompletionMessageParam[];


  const response = await openai.chat.completions.create({
    model: "deepseek-chat",
    stream: true,
    messages,
  });

// Create a ReadableStream from the OpenAI response
const stream = new ReadableStream({
  async start(controller) {
    const encoder = new TextEncoder();
    
    for await (const chunk of response) {
      const content = chunk.choices[0]?.delta?.content || "";
      controller.enqueue(encoder.encode(content));
    }
    controller.close();
  },
});

// Return the stream with proper headers
return new Response(stream, {
  headers: {
    'Content-Type': 'text/plain; charset=utf-8',
    'Transfer-Encoding': 'chunked',
  },
});
}
