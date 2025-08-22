import { NextRequest } from 'next/server'

export const runtime = 'edge'

export async function POST(req: NextRequest) {
  const { prompt } = await req.json()

  const userPrompt = `
Generate 10 behavioral interview questions for the following role: ${prompt}.
For each question, provide a strong, sample answer that a student with internship experience might give.

Format it like this:
Q1: [question]
A1: [answer]
Q2: ...
A2: ...
`

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY!}`,
    },
    body: JSON.stringify({
      model: 'openai/gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are an AI that helps generate interview questions for a job role.',
        },
        {
          role: 'user',
          content: userPrompt,
        },
      ],
    }),
  })

  const data = await response.json()

  const content = data.choices?.[0]?.message?.content || 'Something went wrong!'

  return new Response(JSON.stringify({ reply: content }))
}
