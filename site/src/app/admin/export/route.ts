import { isAdmin } from "@/lib/auth";
import { listInquiries } from "@/lib/inquiries";

export const dynamic = "force-dynamic";

/** Downloads every inquiry as a CSV that opens in Excel or Google Sheets. */
export async function GET() {
  if (!(await isAdmin())) return new Response("Not allowed", { status: 401 });
  const rows = await listInquiries();
  const cols = ["createdAt", "name", "email", "phone", "projectType", "budget", "status", "message", "note", "page"] as const;
  // Quote every cell; a leading = + - @ is prefixed so spreadsheets never run it as a formula.
  const cell = (v: string) => `"${(/^[=+\-@]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
  const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => cell(String(r[c] ?? ""))).join(","))].join("\r\n");
  const date = new Date().toISOString().slice(0, 10);
  return new Response("﻿" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="inquiries-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
