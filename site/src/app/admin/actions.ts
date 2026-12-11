"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { endSession, isAdmin, passwordMatches, startSession } from "@/lib/auth";
import { deleteInquiry, updateInquiry } from "@/lib/inquiries";
import { statuses, type InquiryStatus } from "@/lib/inquiryOptions";

// Slow down password guessing: 8 tries per 15 minutes per IP.
const attempts = new Map<string, number[]>();
async function tooManyAttempts() {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < 15 * 60 * 1000);
  recent.push(now);
  attempts.set(ip, recent);
  return recent.length > 8;
}

export async function login(_prev: { error: string }, fd: FormData): Promise<{ error: string }> {
  if (await tooManyAttempts()) return { error: "Too many attempts. Try again in 15 minutes." };
  if (!passwordMatches(String(fd.get("password") ?? ""))) return { error: "Wrong password." };
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

async function guard() {
  if (!(await isAdmin())) redirect("/admin/login");
}

export async function setStatus(fd: FormData) {
  await guard();
  const status = String(fd.get("status")) as InquiryStatus;
  if (!statuses.includes(status)) return;
  await updateInquiry(String(fd.get("id")), { status });
  revalidatePath("/admin");
}

export async function saveNote(fd: FormData) {
  await guard();
  await updateInquiry(String(fd.get("id")), { note: String(fd.get("note") ?? "").slice(0, 5000) });
  revalidatePath("/admin");
}

export async function removeInquiry(fd: FormData) {
  await guard();
  await deleteInquiry(String(fd.get("id")));
  revalidatePath("/admin");
  redirect("/admin");
}
