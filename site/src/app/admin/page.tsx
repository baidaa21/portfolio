import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { listInquiries, type Inquiry } from "@/lib/inquiries";
import { statusLabel, statuses, type InquiryStatus } from "@/lib/inquiryOptions";
import { site } from "@/content/site";
import { logout, removeInquiry, saveNote, setStatus } from "./actions";
import ConfirmButton from "./ConfirmButton";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ status?: string; q?: string; id?: string }> };

const fmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: site.timezone });

function ago(iso: string) {
  const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  return d < 30 ? `${d}d ago` : fmt.format(new Date(iso)).split(",")[0];
}

const waLink = (phone: string) => {
  const digits = phone.replace(/[^\d]/g, "").replace(/^0/, "92");
  return digits.length >= 8 ? `https://wa.me/${digits}` : null;
};

function href(params: Record<string, string | undefined>) {
  const qs = new URLSearchParams(Object.entries(params).filter((e): e is [string, string] => !!e[1]));
  const s = qs.toString();
  return s ? `/admin?${s}` : "/admin";
}

export default async function AdminPage({ searchParams }: Props) {
  if (!(await isAdmin())) redirect("/admin/login");
  const { status, q = "", id } = await searchParams;
  const all = await listInquiries();

  const filter = statuses.includes(status as InquiryStatus) ? (status as InquiryStatus) : undefined;
  const needle = q.trim().toLowerCase();
  const list = all.filter(
    (x) =>
      (!filter || x.status === filter) &&
      (!needle || [x.name, x.email, x.phone, x.message, x.projectType, x.note].some((v) => v.toLowerCase().includes(needle)))
  );
  const selected: Inquiry | undefined = all.find((x) => x.id === id) ?? (id ? undefined : list[0]);

  const count = (s: InquiryStatus) => all.filter((x) => x.status === s).length;
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const thisWeek = all.filter((x) => new Date(x.createdAt).getTime() > weekAgo).length;
  const topType = Object.entries(
    all.reduce<Record<string, number>>((acc, x) => ((acc[x.projectType] = (acc[x.projectType] ?? 0) + 1), acc), {})
  ).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="adm-app">
      <header className="adm-top">
        <div className="adm-brand">
          <span className="adm-mark" aria-hidden>UJ</span>
          <div>
            <strong>Inquiries</strong>
            <small>{site.fullName} · admin</small>
          </div>
        </div>
        <nav className="adm-top-actions">
          <Link href="/" className="adm-btn" target="_blank">View site</Link>
          <a href="/admin/export" className="adm-btn">Export CSV</a>
          <form action={logout}>
            <button className="adm-btn">Log out</button>
          </form>
        </nav>
      </header>

      <section className="adm-stats" aria-label="Summary">
        <div><span>Total inquiries</span><strong>{all.length}</strong></div>
        <div className="is-hot"><span>New, not replied</span><strong>{count("new")}</strong></div>
        <div><span>Last 7 days</span><strong>{thisWeek}</strong></div>
        <div>
          <span>Won</span>
          <strong>
            {count("won")}
            {all.length ? <small> · {Math.round((count("won") / all.length) * 100)}%</small> : null}
          </strong>
        </div>
        <div><span>Most asked for</span><strong className="adm-stat-text">{topType ? topType[0] : "—"}</strong></div>
      </section>

      <div className="adm-toolbar">
        <nav className="adm-tabs" aria-label="Filter by status">
          <Link href={href({ q })} className={!filter ? "on" : ""}>All <b>{all.length}</b></Link>
          {statuses.map((s) => (
            <Link key={s} href={href({ status: s, q })} className={filter === s ? "on" : ""}>
              {statusLabel[s]} <b>{count(s)}</b>
            </Link>
          ))}
        </nav>
        <form className="adm-search" action="/admin">
          {filter && <input type="hidden" name="status" value={filter} />}
          <input type="search" name="q" defaultValue={q} placeholder="Search name, email, message…" aria-label="Search inquiries" />
        </form>
      </div>

      <div className={`adm-body ${id ? "has-selection" : ""}`}>
        <ul className="adm-list" aria-label="Inquiries">
          {list.length === 0 && (
            <li className="adm-empty">
              {all.length === 0 ? "No inquiries yet. When someone sends the contact form, it shows up here." : "Nothing matches this filter."}
            </li>
          )}
          {list.map((x) => (
            <li key={x.id}>
              <Link href={href({ status: filter, q, id: x.id })} className={`adm-item ${selected?.id === x.id ? "on" : ""}`} scroll={false}>
                <div className="adm-item-top">
                  <strong>{x.name}</strong>
                  <time dateTime={x.createdAt}>{ago(x.createdAt)}</time>
                </div>
                <div className="adm-item-meta">
                  <span className={`adm-status adm-status--${x.status}`}>{statusLabel[x.status]}</span>
                  <span>{x.projectType}</span>
                  <span>{x.budget}</span>
                </div>
                <p>{x.message}</p>
              </Link>
            </li>
          ))}
        </ul>

        <article className="adm-detail" aria-label="Inquiry details">
          {selected ? (
            <>
              <Link href={href({ status: filter, q })} className="adm-back">← All inquiries</Link>
              <header className="adm-detail-head">
                <div>
                  <h1>{selected.name}</h1>
                  <p>
                    Received {fmt.format(new Date(selected.createdAt))}
                    {selected.page ? ` · from ${selected.page}` : ""}
                  </p>
                </div>
                <span className={`adm-status adm-status--${selected.status}`}>{statusLabel[selected.status]}</span>
              </header>

              <dl className="adm-facts">
                <div><dt>Email</dt><dd><a href={`mailto:${selected.email}`}>{selected.email}</a></dd></div>
                <div><dt>WhatsApp</dt><dd>{selected.phone || "—"}</dd></div>
                <div><dt>Needs</dt><dd>{selected.projectType}</dd></div>
                <div><dt>Budget</dt><dd>{selected.budget}</dd></div>
              </dl>

              <div className="adm-message">{selected.message}</div>

              <div className="adm-reply">
                <a
                  className="adm-btn adm-btn--primary"
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: your ${selected.projectType} project`)}&body=${encodeURIComponent(`Hi ${selected.name.split(" ")[0]},\n\nThanks for reaching out about ${selected.projectType.toLowerCase()}.\n\n`)}`}
                >
                  Reply by email
                </a>
                {selected.phone && waLink(selected.phone) && (
                  <a className="adm-btn adm-btn--wa" href={waLink(selected.phone)!} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                )}
              </div>

              <div className="adm-section">
                <h2>Status</h2>
                <div className="adm-status-btns">
                  {statuses.map((s) => (
                    <form key={s} action={setStatus}>
                      <input type="hidden" name="id" value={selected.id} />
                      <input type="hidden" name="status" value={s} />
                      <button className={`adm-chip ${selected.status === s ? "on" : ""}`} aria-pressed={selected.status === s}>
                        {statusLabel[s]}
                      </button>
                    </form>
                  ))}
                </div>
              </div>

              <form action={saveNote} className="adm-section">
                <h2><label htmlFor="note">Private note</label></h2>
                <input type="hidden" name="id" value={selected.id} />
                <textarea id="note" name="note" rows={4} defaultValue={selected.note} key={selected.id} placeholder="Call notes, quote sent, follow-up date…" />
                <button className="adm-btn">Save note</button>
              </form>

              <form action={removeInquiry} className="adm-danger">
                <input type="hidden" name="id" value={selected.id} />
                <ConfirmButton message={`Delete the inquiry from ${selected.name}? This cannot be undone.`}>Delete inquiry</ConfirmButton>
              </form>
            </>
          ) : (
            <div className="adm-empty adm-empty--detail">Select an inquiry to read it.</div>
          )}
        </article>
      </div>
    </div>
  );
}
