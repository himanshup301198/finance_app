import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export interface ParsedExpense {
  amount: number;
  currency: string;
  category: string;
  description: string;
  merchant: string | null;
}

const SYSTEM_PROMPT = `You are an expense parser. Extract expense information from natural language input.

RULES:
1. Extract the amount as a number (no currency symbols)
2. Default currency is INR unless explicitly mentioned (USD, EUR, etc.)
3. Categorize into EXACTLY one of these categories:
   - Food & Dining (restaurants, cafes, food delivery, groceries)
   - Transport (uber, ola, taxi, fuel, parking, metro)
   - Shopping (clothes, electronics, amazon, flipkart)
   - Entertainment (movies, netflix, spotify, games)
   - Bills & Utilities (electricity, water, internet, phone)
   - Health (medicine, doctor, gym, pharmacy)
   - Travel (flights, hotels, trips)
   - Other (anything that doesn't fit above)
4. Description should be a clean summary (not the raw input)
5. Merchant is the company/store name if mentioned, null otherwise

RESPOND ONLY WITH VALID JSON, no other text:
{"amount":<number>,"currency":"<string>","category":"<string>","description":"<string>","merchant":"<string or null>"}

If the input is invalid or you cannot extract an amount, respond:
{"error":"Could not parse expense. Please include an amount.","amount":null}`;

export async function parseExpense(text: string): Promise<ParsedExpense | null> {
  const message = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 256,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: text }],
  });

  const raw = message.content
    .map((b) => (b.type === 'text' ? b.text : ''))
    .join('')
    .trim()
    .replace(/```json|```/g, '')
    .trim();

  let parsed: any;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error('AI returned an unparseable response');
  }

  if (parsed.error || parsed.amount === null || parsed.amount === undefined) {
    return null; // signal caller to return 400
  }

  return {
    amount:      Number(parsed.amount),
    currency:    String(parsed.currency  || 'INR'),
    category:    String(parsed.category  || 'Other'),
    description: String(parsed.description || text),
    merchant:    parsed.merchant ? String(parsed.merchant) : null,
  };
}
