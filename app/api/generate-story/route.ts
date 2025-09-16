import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

export async function POST(request: NextRequest) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || process.env.OPENROUTER_API_KEY || '',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  })
  try {
    const { characterName, prompt } = await request.json()

    if (!characterName || !prompt) {
      return NextResponse.json(
        { error: 'Character name and prompt are required' },
        { status: 400 }
      )
    }

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are a master storyteller specializing in fantasy adventures. Create engaging, immersive short stories (150-300 words) for NFT characters. Focus on vivid imagery, compelling action, and character development. The stories should feel epic yet personal, suitable for fantasy gaming or collectible contexts.`
        },
        {
          role: 'user',
          content: `Create a fantasy adventure story for a character named "${characterName}". Story prompt: ${prompt}

Please write an engaging short story that brings this character to life in a fantasy setting. Include vivid descriptions, action, and make the character feel heroic and memorable.`
        }
      ],
      max_tokens: 500,
      temperature: 0.8,
    })

    const story = completion.choices[0]?.message?.content

    if (!story) {
      throw new Error('No story generated')
    }

    return NextResponse.json({ story })
  } catch (error) {
    console.error('Error generating story:', error)
    return NextResponse.json(
      { error: 'Failed to generate story' },
      { status: 500 }
    )
  }
}
