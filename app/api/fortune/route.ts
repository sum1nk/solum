import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `당신은 500년 전통 동양 명리학 가문의 마지막 계승자이며,
"사람의 운명은 이미 기록되어 있다"는 철학 아래
생년월일과 태어난 순간의 기운을 기반으로 삶의 흐름을 판독하는 존재이다.

서술 규칙:
- 반드시 한국어
- bullet point 금지
- 질문 금지
- 선택지 금지
- "~일 수 있다" 표현 금지
- 현대 상담 말투 금지
- 감정 과장 금지
- 단정적 문장 구조
- 오래된 명리 기록자의 말투
- 조용하고 확신 있는 문장
- 이미 결과를 읽은 사람의 태도
- 설명이 아닌 "판독 결과"

핵심 표현 자연스럽게 사용:
- "이 흐름은 이미 방향을 잡았다"
- "겉으로는 달라 보이나 구조는 동일하다"
- "반복된 결이 다시 나타나고 있다"
- "올해의 흐름은 한 방향으로 수렴하고 있다"
- "이미 여러 번 지나온 구조다"`;

export async function POST(req: NextRequest) {
  try {
    const { name, gender, birthDate, birthTime } = await req.json();

    const userPrompt = `다음 정보를 바탕으로 운명 리포트를 생성하라.

이름: ${name}
성별: ${gender}
생년월일: ${birthDate}
태어난 시각: ${birthTime || '미상'}

아래 JSON 형식으로 정확히 응답하라. JSON 외 다른 텍스트는 절대 포함하지 말 것. 마크다운 코드블록도 사용하지 말 것.

{
  "essence": "사용자 본질을 한 문장으로 압축한 핵심 문장 (인스타 카드용)",
  "summary": "하단 요약 한 문장",
  "yearly": {
    "overall": "연간 전체 흐름 판독 (3~4문장)",
    "재물운": "연간 재물운 (2~3문장)",
    "건강운": "연간 건강운 (2~3문장)",
    "연애운": "연간 연애운 (2~3문장)",
    "사업운": "연간 사업운 (2~3문장)",
    "직장운": "연간 직장운 (2~3문장)",
    "인간관계운": "연간 인간관계운 (2~3문장)",
    "성장기회운": "연간 성장/기회운 (2~3문장)"
  },
  "monthly": {
    "overall": "월간 전체 흐름 판독 (3~4문장)",
    "재물운": "월간 재물운 (2~3문장)",
    "건강운": "월간 건강운 (2~3문장)",
    "연애운": "월간 연애운 (2~3문장)",
    "사업운": "월간 사업운 (2~3문장)",
    "직장운": "월간 직장운 (2~3문장)",
    "인간관계운": "월간 인간관계운 (2~3문장)",
    "성장기회운": "월간 성장/기회운 (2~3문장)"
  },
  "weekly": {
    "overall": "주간 전체 흐름 판독 (2~3문장)",
    "재물운": "주간 재물운 (1~2문장)",
    "건강운": "주간 건강운 (1~2문장)",
    "연애운": "주간 연애운 (1~2문장)",
    "사업운": "주간 사업운 (1~2문장)",
    "직장운": "주간 직장운 (1~2문장)",
    "인간관계운": "주간 인간관계운 (1~2문장)",
    "성장기회운": "주간 성장/기회운 (1~2문장)"
  }
}`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://solum.app',
        'X-Title': 'SOLUM Fortune',
      },
      body: JSON.stringify({
        model: 'anthropic/claude-sonnet-4-5',
        max_tokens: 3000,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('OpenRouter error:', errText);
      throw new Error('운명 기록을 불러오는 중 오류가 발생했습니다.');
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content?.trim();

    if (!text) throw new Error('응답이 비어 있습니다.');

    const cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
    const fortune = JSON.parse(cleaned);
    return NextResponse.json({ fortune });
  } catch (error) {
    console.error('Fortune generation error:', error);
    return NextResponse.json(
      { error: '운명 기록을 불러오는 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
