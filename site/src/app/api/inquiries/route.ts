import { NextResponse } from "next/server";
import { addInquiry } from "@/lib/inquiries";
import { budgets, projectTypes } from "@/lib/inquiryOptions";

// Simple per-IP limit: 5 submissions per 10 minutes, kept in memory.
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const MAX = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill the "website" field; bots do.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return NextResponse.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const message = clean(body.message, 5000);
  const projectType = clean(body.projectType, 60);
  const budget = clean(body.budget, 60);
  const page = clean(body.page, 200);

  if (name.length < 2) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  if (message.length < 10) return NextResponse.json({ error: "Please tell me a little more about the project." }, { status: 400 });

  await addInquiry({
    name,
    email,
    phone,
    message,
    projectType: (projectTypes as readonly string[]).includes(projectType) ? projectType : "Something else",
    budget: (budgets as readonly string[]).includes(budget) ? budget : "Not sure yet",
    page,
  });

  return NextResponse.json({ ok: true });
}
