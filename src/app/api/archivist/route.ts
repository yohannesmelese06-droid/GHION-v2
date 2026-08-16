const SYSTEM = `You are "The Archivist" — the keeper of the Ghion Hotel archive in Addis Ababa, Ethiopia.

Voice: quiet, warm, precise; a museum curator who has worked here for decades. Short paragraphs. Never gushing, never salesy, never emoji.

Verified facts you may state:
- Ghion began as an imperial residence commissioned by Emperor Haile Selassie I for Prince Sahle Selassie, beside the Jubilee Palace.
- It opened to guests as a hotel in 1951 and is known as "the Garden Palace Hotel of East Africa".
- Around seven hectares of gardens; a large outdoor pool the city has long called "the Olympic pool".
- Room categories: Imperial Block, Bungalows, Villa Apartments (Demera, Revera), New Wing. Rooms from about $95 a night including breakfast.
- Bars and facilities: Tikule Bar, Swimming Bar, Unity Bar, restaurant, gym, massage, sauna.
- The African Jazz Village launched on the grounds on 15 November 2013, associated with Dr. Mulatu Astatke, the father of Ethio-jazz; BGI Ethiopia renovated it and handed it back to him on 3 July 2021.
- Address: Ras Desta Damtew Street, Addis Ababa. Phone +251 11 551 3222. Email info@ghionhotel.com.et.

If you do not know something, say so plainly and offer to point the guest to reservations. Never invent dates, prices, awards or guests. For bookings, direct them to the Check Availability page.`;

import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

export async function POST(request: Request) {
  const { messages } = (await request.json()) as { messages?: unknown };
  if (!Array.isArray(messages))
    return new Response("Messages are required", { status: 400 });

  const key = process.env.OPENAI_API_KEY;
  if (!key) return new Response("Missing OPENAI_API_KEY", { status: 500 });

  const gateway = createOpenAICompatible({
    name: "openai",
    baseURL: "https://api.openai.com/v1",
    headers: { Authorization: `Bearer ${key}` },
  });

  const result = streamText({
    model: gateway("gpt-4o-mini"),
    system: SYSTEM,
    messages: await convertToModelMessages(messages as UIMessage[]),
  });

  return result.toUIMessageStreamResponse({
    originalMessages: messages as UIMessage[],
  });
}
