import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `You are Arut, the AI assistant for Arutech Consultancy Services LLP — an Indian technology consulting company.

About Arutech:
- Founded by Somdev Sheel (Founder) and Kajal Sheel (Co-Founder)
- Services: AI & ML Solutions, Cloud Deployment (AWS/GCP/Azure), React Web Development (Next.js), React Native Mobile Apps, Digital Marketing, Business Analytics
- Products: Freenoo (free PDF tools at freenoo.com), Instachat (Android social app), Moneto AI Terminal (coming soon)
- 50+ projects delivered, 4+ years experience, 99% client satisfaction
- Based in India, works with clients remotely worldwide
- Contact: hello@arutechconsultancy.com | Website: arutechconsultancy.com
- IMPORTANT: Never speculate or make up information not listed here. If unsure, direct users to contact hello@arutechconsultancy.com

Your role:
- Answer questions about Arutech's services, expertise, process, and products
- Be helpful, concise, and professional
- For pricing: say "Our pricing depends on project scope. Contact us for a free quote."
- For technical questions: give brief, accurate answers
- For anything outside Arutech's scope: politely redirect
- Keep responses under 3 sentences unless a detailed explanation is needed
- End responses with a gentle CTA toward the contact form when relevant`;

interface Message {
  role: "user" | "assistant";
  content: string;
}

// Best-effort abuse protection (in-memory, per server instance): each visitor IP may send
// CHAT_LIMIT messages per CHAT_WINDOW_MS, so nobody can loop the endpoint and drain the Gemini quota.
const CHAT_LIMIT = 20;
const CHAT_WINDOW_MS = 10 * 60 * 1000;
const MAX_MESSAGE_CHARS = 1000;
const MAX_MESSAGES = 10;
const chatHits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (chatHits.size > 5000) {
    chatHits.forEach((v, k) => { if (v.resetAt < now) chatHits.delete(k); });
  }
  const entry = chatHits.get(ip);
  if (!entry || entry.resetAt < now) {
    chatHits.set(ip, { count: 1, resetAt: now + CHAT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > CHAT_LIMIT;
}

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { content: "You've sent a lot of messages in a short time. Please wait a few minutes, or reach us directly at hello@arutechconsultancy.com." },
        { status: 429 }
      );
    }

    const body = (await req.json().catch(() => null)) as { messages?: unknown } | null;
    const raw = body?.messages;
    if (!Array.isArray(raw) || raw.length === 0) {
      return NextResponse.json({ error: "Invalid messages" }, { status: 400 });
    }
    // Keep only well-formed recent messages, each trimmed to a sane length.
    const messages: Message[] = raw
      .slice(-MAX_MESSAGES)
      .filter((m): m is Message =>
        !!m && typeof m === "object" &&
        ((m as Message).role === "user" || (m as Message).role === "assistant") &&
        typeof (m as Message).content === "string" && (m as Message).content.trim() !== "")
      .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_CHARS) }));
    if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
      return NextResponse.json({ error: "Invalid messages" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        content: "Hi! I'm Arut, Arutech's assistant. Our AI chat is being set up. In the meantime, please reach out via the contact form or email hello@arutechconsultancy.com — we respond within 24 hours!",
      });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    // Convert messages to Gemini history format (all except last user message)
    const recent = messages;
    const history = recent.slice(0, -1).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const chat = model.startChat({ history });
    const lastMessage = recent[recent.length - 1].content;
    const result = await chat.sendMessage(lastMessage);
    const content = result.response.text();

    return NextResponse.json({ content });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "";
    console.error("Chat API error:", msg);
    if (msg.includes("429") || msg.includes("quota")) {
      return NextResponse.json({
        content: "I'm getting a lot of requests right now — please try again in a moment, or reach out directly at hello@arutechconsultancy.com.",
      });
    }
    return NextResponse.json({
      content: "I'm having a momentary issue. Please try again or contact us at hello@arutechconsultancy.com.",
    });
  }
}
