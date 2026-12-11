import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import type { InquiryStatus } from "./inquiryOptions";

export type Inquiry = {
  id: string;
  createdAt: string; // ISO date
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  message: string;
  status: InquiryStatus;
  note: string;
  page: string; // page the form was sent from
};

/**
 * Inquiries are kept in one JSON file on the server (data/inquiries.json, outside /public).
 * This works on any host with a normal disk (VPS, cPanel Node app, Railway, Render with a disk).
 * Serverless hosts like Vercel do not keep files, so a database would replace these four functions there.
 * Set INQUIRIES_DIR to a folder outside the app so uploading a new version never touches saved inquiries.
 */
const FILE = path.join(process.env.INQUIRIES_DIR || path.join(process.cwd(), "data"), "inquiries.json");

let queue: Promise<unknown> = Promise.resolve();
/** Run file writes one at a time so two submissions never overwrite each other. */
function serial<T>(fn: () => Promise<T>): Promise<T> {
  const next = queue.then(fn, fn);
  queue = next.catch(() => undefined);
  return next;
}

async function readAll(): Promise<Inquiry[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as Inquiry[];
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
}

async function writeAll(list: Inquiry[]) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(list, null, 2), "utf8");
  await fs.rename(tmp, FILE); // atomic swap, so a crash never leaves half a file
}

export async function listInquiries(): Promise<Inquiry[]> {
  const list = await readAll();
  return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function addInquiry(data: Omit<Inquiry, "id" | "createdAt" | "status" | "note">) {
  return serial(async () => {
    const list = await readAll();
    const item: Inquiry = { ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: "new", note: "" };
    list.push(item);
    await writeAll(list);
    return item;
  });
}

export function updateInquiry(id: string, patch: Partial<Pick<Inquiry, "status" | "note">>) {
  return serial(async () => {
    const list = await readAll();
    const item = list.find((x) => x.id === id);
    if (!item) return null;
    Object.assign(item, patch);
    await writeAll(list);
    return item;
  });
}

export function deleteInquiry(id: string) {
  return serial(async () => {
    const list = await readAll();
    await writeAll(list.filter((x) => x.id !== id));
  });
}
