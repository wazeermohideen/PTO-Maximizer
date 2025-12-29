import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { SYSTEM_PROMPT } from '@/lib/constants';

interface PTOPlanRequest {
  ptoDays: number;
}

interface BreakInfo {
  description: string;
  start_date: string;
  end_date: string;
  pto_days: number;
  total_days_off: number;
  reason: string;
}

interface PlanInfo {
  plan_name: string;
  breaks: BreakInfo[];
}

interface PTOPlanResponse {
  pto_days_used: number;
  total_days_off: number;
  efficiency_score: number;
  plans: PlanInfo[];
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as PTOPlanRequest;
    const { ptoDays } = body;

    if (!ptoDays || ptoDays < 1) {
      return NextResponse.json(
        { error: 'PTO days must be at least 1' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GOOGLE_GENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Google Gemini API key is not configured' },
        { status: 500 }
      );
    }

    const client = new GoogleGenerativeAI(apiKey);
    const model = client.getGenerativeModel({
      model: 'gemini-2.0-flash',
      systemInstruction: SYSTEM_PROMPT,
    });

    const userMessage = `I have ${ptoDays} PTO days. Suggest optimal usage for 2026.`;

    const result = await model.generateContent(userMessage);
    const generatedText = result.response.text();

    if (!generatedText) {
      return NextResponse.json(
        { error: 'No response from API' },
        { status: 500 }
      );
    }

    // Extract JSON from response (in case there's extra text)
    const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error('Could not find JSON in response:', generatedText);
      return NextResponse.json(
        { error: 'Invalid response format from AI' },
        { status: 500 }
      );
    }

    const planData = JSON.parse(jsonMatch[0]) as PTOPlanResponse;

    return NextResponse.json(planData);
  } catch (error) {
    console.error('Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
