"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  BarChart3,
  Users,
  Eye,
  EyeOff,
  Inbox,
  Images,
  ChartPie,
  Menu,
  BriefcaseBusiness,
  Mail,
  LockKeyhole,
} from "lucide-react";
import type { Dashboard, Inquiry, Content } from "@/lib/admin-store";

const input =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:outline-zinc-700";
const button =
  "rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50";
type Payload = FormData | Record<string, unknown>;
type Save = (payload: Payload) => Promise<boolean>;

function useSave() {
  const router = useRouter();
  const [waiting, start] = useTransition();
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  async function save(payload: Payload) {
    if (busy || waiting) return false;
    setBusy(true);
    setNotice("");
    try {
      if (
        process.env.NEXT_PUBLIC_MRIDA_CHUNK_UPLOAD === "true" &&
        payload instanceof FormData
      ) {
        const file = payload.get("file");
        const half = 4 * 1024 * 1024;
        if (file instanceof File && file.size > half && file.size <= 2 * half) {
          const first = new FormData();
          first.set("action", "stage");
          first.set("file", file.slice(0, half));
          const staged = await fetch("/api/admin", {
            method: "POST",
            body: first,
          });
          if (!staged.ok) throw Error("Photo upload failed");
          payload.set("part", (await staged.json()).part);
          payload.set("file", file.slice(half));
        }
      }
      const res = await fetch("/api/admin", {
        method: "POST",
        ...(payload instanceof FormData
          ? { body: payload }
          : {
              body: JSON.stringify(payload),
              headers: { "Content-Type": "application/json" },
            }),
      });
      if (!res.ok) {
        if (
          res.status === 401 &&
          (payload instanceof FormData || payload.action !== "login")
        )
          location.reload();
        setNotice((await res.json()).error);
        return false;
      }
      if (
        !(payload instanceof FormData) &&
        ["login", "logout", "changePassword", "changeEmail"].includes(
          String(payload.action),
        )
      ) {
        location.replace(
          payload.action === "changeEmail"
            ? "/admin?changed=email"
            : payload.action === "changePassword"
              ? "/admin?changed=1"
              : "/admin",
        );
        return true;
      }
      start(() => router.refresh());
      setNotice("Changes saved.");
      return true;
    } catch {
      setNotice("Could not save. Check your connection and retry.");
      return false;
    } finally {
      setBusy(false);
    }
  }
  return { save, busy: busy || waiting, notice, setNotice };
}

function PasswordField({ name, label }: { name: string; label: string }) {
  const [visible, setVisible] = useState(false);
  const isNew = name === "next" || name === "confirm";
  const id = "admin-password-" + name;
  const Icon = visible ? EyeOff : Eye;
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-center gap-2">
        {name === "password" && <LockKeyhole size={15} />}
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          required
          type={visible ? "text" : "password"}
          name={name}
          autoComplete={isNew ? "new-password" : "current-password"}
          minLength={isNew ? 12 : 1}
          maxLength={256}
          className={input + " pr-12"}
        />
        <button
          type="button"
          aria-controls={id}
          aria-label={(visible ? "Hide " : "Show ") + label.toLowerCase()}
          className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-lg text-zinc-500 hover:text-zinc-900"
          onClick={() => setVisible((v) => !v)}
        >
          <Icon size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function Login({ changed }: { changed?: string }) {
  const { save, notice, busy } = useSave();
  return (
    <main className="grid min-h-screen bg-white text-zinc-900 lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <Image
          fill
          loading="eager"
          className="object-cover"
          src="/media/gallery/gallery-02.webp"
          alt=""
        />
      </div>
      <section className="m-auto w-full max-w-md p-8">
        <p className="mb-12 text-xs font-semibold uppercase tracking-[.32em] text-[#3F3F46]">
          Mrida Infra
        </p>
        <h1 className="font-sans text-5xl">Studio sign in</h1>
        <p className="mb-8 mt-2 text-sm text-zinc-600">
          {changed === "email"
            ? "Login email changed. Sign in with your new email and existing password."
            : changed === "1"
              ? "Password changed. Sign in with your new password."
              : "For authorized administrators only."}
        </p>
        <form
          method="post"
          className="space-y-5 text-sm"
          onSubmit={(e) => {
            e.preventDefault();
            save({
              ...Object.fromEntries(new FormData(e.currentTarget)),
              action: "login",
            });
          }}
        >
          <label className="block">
            <span className="mb-2 flex items-center gap-2">
              <Mail size={15} />
              Email
            </span>
            <input
              required
              type="email"
              autoComplete="username"
              name="email"
              className={input}
            />
          </label>
          <PasswordField name="password" label="Password" />
          <button className={button + " w-full"} disabled={busy}>
            Sign in
          </button>
          <p role="alert" className="text-red-700">
            {notice}
          </p>
        </form>
      </section>
    </main>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <section className="min-w-0 space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
      {children}
    </section>
  );
}

function Overview({
  data,
  open,
}: {
  data: Dashboard;
  open: (id?: number) => void;
}) {
  const { days, rows, visitors, inquiries } = data;
  const stats = [
    { label: "Visitors", value: visitors, icon: Users },
    {
      label: "Page views",
      value: days.reduce((sum, d) => sum + d.views, 0),
      icon: Eye,
    },
    {
      label: "New inquiries",
      value: inquiries.filter((i) => i.status === "New").length,
      icon: Inbox,
    },
    { label: "Total inquiries", value: inquiries.length, icon: Mail },
  ];
  const pages: Record<string, number> = {};
  for (const { page, views } of rows) pages[page] = (pages[page] || 0) + views;
  return (
    <>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <div className="flex flex-wrap items-center justify-between gap-1 text-sm text-zinc-600">
              {stat.label}
              <stat.icon size={18} className="text-zinc-800" />
            </div>
            <p className="text-3xl font-semibold tabular-nums">{stat.value}</p>
          </Card>
        ))}
      </div>
      <Card>
        <h2 className="font-semibold">Website traffic</h2>
        <p className="text-sm text-zinc-500">
          Last 30 days, India time, Only browsers that accept analytics are
          counted.
        </p>
        <div className="h-64 w-full text-xs">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={days} margin={{ right: 15, top: 10 }}>
              <defs>
                <linearGradient id="app1Completed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3F3F46" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#3F3F46" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="day"
                tickFormatter={(day) => day.slice(5)}
                minTickGap={25}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
                width={32}
              />
              <Tooltip />
              <Legend />
              <Area
                dataKey="views"
                name="Page views"
                type="monotone"
                stroke="#3F3F46"
                fill="url(#app1Completed)"
                strokeWidth={2}
              />
              <Area
                dataKey="visitors"
                name="Visitors"
                type="monotone"
                stroke="#22645e"
                strokeDasharray="4 4"
                fill="none"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <h2 className="font-semibold">Top pages</h2>
          {!rows.length && <p>No visits recorded yet.</p>}
          {Object.entries(pages)
            .sort((a, b) => b[1] - a[1])
            .map(([page, count]) => (
              <p key={page} className="flex justify-between">
                <span>{page}</span>
                {count}
              </p>
            ))}
        </Card>
        <Card>
          <button
            onClick={() => open()}
            className="flex w-full items-center justify-between font-semibold"
          >
            Latest inquiries
          </button>
          {!inquiries.length && <p>No contact forms received yet.</p>}
          {inquiries.slice(0, 5).map((i) => (
            <button
              type="button"
              key={i.id}
              onClick={() => open(i.id)}
              className="flex w-full items-start justify-between gap-3 text-left hover:text-zinc-900"
            >
              <span className="min-w-0 break-words">
                <span className="block font-medium">{i.name}</span>
                <span className="line-clamp-2 text-sm text-zinc-600">
                  {i.message || i.projectType}
                </span>
              </span>
              <span className="shrink-0 text-zinc-500">{i.status}</span>
            </button>
          ))}
        </Card>
      </div>
    </>
  );
}

function InboxList({
  items,
  save,
  selected,
  showAll,
}: {
  items: Inquiry[];
  save: Save;
  selected?: number;
  showAll: () => void;
}) {
  const [query, setQuery] = useState("");
  const matches =
    selected !== undefined
      ? items.filter((i) => i.id === selected)
      : items.filter((i) =>
          Object.values(i)
            .join(" ")
            .toLowerCase()
            .includes(query.toLowerCase()),
        );
  return (
    <>
      {selected !== undefined ? (
        <button
          type="button"
          onClick={showAll}
          className="text-zinc-900 underline"
        >
          View all inquiries
        </button>
      ) : (
        <input
          aria-label="Search inquiries"
          className={input}
          placeholder="Search inquiries by name, phone, email or message"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      )}
      {!matches.length && <p>No inquiries found.</p>}
      {matches.map((i) => (
        <Card key={i.id}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 break-words">
              <h2 className="text-lg font-semibold">{i.name}</h2>
              <p>
                Submitted{" "}
                {new Date(i.created).toLocaleString("en-IN", {
                  timeZone: "Asia/Kolkata",
                })}{" "}
                IST
              </p>
            </div>
            <label>
              Status
              <select
                className={input}
                value={i.status}
                onChange={(e) =>
                  save({ action: "status", id: i.id, status: e.target.value })
                }
              >
                {["New", "Contacted", "Closed"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>
          <dl className="grid gap-4 border-t pt-4 sm:grid-cols-2">
            <div>
              <dt className="mb-1 text-xs text-zinc-500">Phone / WhatsApp</dt>
              <dd>
                <a
                  className="break-all text-zinc-900 underline"
                  href={"tel:" + i.phone}
                >
                  {i.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="mb-1 text-xs text-zinc-500">Email</dt>
              <dd>
                {i.email ? (
                  <a
                    className="break-all text-zinc-900 underline"
                    href={"mailto:" + i.email}
                  >
                    {i.email}
                  </a>
                ) : (
                  "Not provided"
                )}
              </dd>
            </div>
            <div className="min-w-0 break-words">
              <dt className="mb-1 text-xs text-zinc-500">City / location</dt>
              <dd>{i.location || "Not provided"}</dd>
            </div>
            <div className="min-w-0 break-words">
              <dt className="mb-1 text-xs text-zinc-500">Project scope</dt>
              <dd>{i.projectType}</dd>
            </div>
            <div className="min-w-0 rounded-lg bg-zinc-50 p-4 sm:col-span-2">
              <dt className="mb-2 font-medium">Message</dt>
              <dd className="whitespace-pre-wrap break-words leading-relaxed">
                {i.message || "No message provided."}
              </dd>
            </div>
          </dl>
        </Card>
      ))}
    </>
  );
}

function ChartEditor({ site, save }: { site: Content; save: Save }) {
  const [counts, set] = useState(
    site.chart[0].slices.map((s) => String(s.count ?? 0)),
  );
  return (
    <Card>
      <h2 className="font-semibold">Homepage project breakdown</h2>
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          save({
            action: "chart",
            revision: site.revision,
            counts: counts.map(Number),
          });
        }}
      >
        {site.chart[0].slices.map((slice, i) => (
          <label key={slice.id} className="flex items-center gap-3">
            <span
              className="size-3 rounded-full"
              style={{ background: slice.color }}
            />
            {slice.label}
            <span className="ml-auto w-28">
              <input
                className={input}
                type="number"
                min={0}
                max={1000000}
                required
                value={counts[i]}
                onChange={(e) =>
                  set(counts.map((n, j) => (i === j ? e.target.value : n)))
                }
              />
            </span>
          </label>
        ))}
        <p className="border-t pt-4 font-semibold">
          Total projects, {counts.reduce((a, b) => a + Number(b), 0)}
        </p>
        <button className={button}>Publish chart</button>
      </form>
    </Card>
  );
}

function Photos({
  site,
  portfolio,
  save,
}: {
  site: Content;
  portfolio: boolean;
  save: Save;
}) {
  const [group, select] = useState(portfolio ? 1 : 0);
  const photos = group ? site.portfolio[group - 1].images : site.gallery;
  return (
    <>
      {portfolio && (
        <select
          aria-label="Portfolio category"
          className={input}
          value={group}
          onChange={(e) => select(Number(e.target.value))}
        >
          {site.portfolio.map((space, i) => (
            <option key={space.name} value={i + 1}>
              {space.name}
            </option>
          ))}
        </select>
      )}
      <p>JPG, PNG or WebP up to 8 MB. Publishing updates the public website.</p>
      <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
        {[...photos, null].map((photo, i) => (
          <Card key={group + "-" + i + "-" + site.revision}>
            {photo ? (
              <Image
                width={640}
                height={360}
                loading="eager"
                src={photo.src}
                alt={photo.alt}
                className="aspect-video h-auto w-full rounded-xl object-cover"
              />
            ) : (
              <h2 className="text-lg font-semibold">Add photo</h2>
            )}
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                const form = new FormData(e.currentTarget);
                form.set("action", "save");
                save(form);
              }}
            >
              <input type="hidden" name="group" value={group} />
              <input type="hidden" name="revision" value={site.revision} />
              <input type="hidden" name="index" value={photo ? i : "new"} />
              <label className="block">
                {photo ? "Replace photo" : "Select file"}
                <input
                  type="file"
                  name="file"
                  className="mt-2 block w-full text-xs"
                  accept="image/jpeg,image/png,image/webp"
                  required={!photo}
                />
              </label>
              <label className="block">
                Image description
                <textarea
                  className={input}
                  name="alt"
                  required
                  maxLength={240}
                  defaultValue={photo?.alt}
                />
              </label>
              <label className={group ? "block" : "hidden"}>
                Caption
                <input
                  className={input}
                  name="caption"
                  maxLength={120}
                  defaultValue={
                    photo && "caption" in photo ? String(photo.caption) : ""
                  }
                />
              </label>
              <div className="flex items-center justify-between">
                <button className={button}>Publish photo</button>
                {photo && photos.length > 1 && (
                  <button
                    type="button"
                    className="text-red-700"
                    onClick={() => {
                      if (confirm("Remove this photo from the website?")) {
                        const f = new FormData();
                        for (const [k, v] of Object.entries({
                          action: "remove",
                          group,
                          index: i,
                          revision: site.revision,
                          alt: photo.alt,
                          caption: "",
                        }))
                          f.set(k, String(v));
                        save(f);
                      }
                    }}
                  >
                    Remove
                  </button>
                )}
              </div>
            </form>
          </Card>
        ))}
      </div>
    </>
  );
}

function EmailForm({ save, email }: { save: Save; email?: string }) {
  return (
    <div className="max-w-lg">
      <Card>
        <h2 className="font-semibold">Current login email</h2>
        <p className="break-all">{email}</p>
        <p>
          This changes only your admin login and signs you out on all devices.
          Your password stays the same.
        </p>
        <form
          method="post"
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            save({
              ...Object.fromEntries(new FormData(e.currentTarget)),
              action: "changeEmail",
            });
          }}
        >
          <label className="block">
            New login email
            <input
              className={input + " mt-2"}
              type="email"
              name="email"
              autoComplete="off"
              maxLength={254}
              required
            />
          </label>
          <label className="block">
            Confirm new login email
            <input
              className={input + " mt-2"}
              type="email"
              name="confirm"
              autoComplete="off"
              maxLength={254}
              required
            />
          </label>
          <PasswordField name="current" label="Current password" />
          <button className={button}>Change login email</button>
        </form>
      </Card>
    </div>
  );
}

function PasswordForm({ save }: { save: Save }) {
  return (
    <div className="max-w-lg">
      <Card>
        <h2 className="font-semibold">Update your admin password</h2>
        <p>
          Use 12 to 256 characters. Changing your password signs you out on all
          devices.
        </p>
        <form
          method="post"
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            save({
              ...Object.fromEntries(new FormData(e.currentTarget)),
              action: "changePassword",
            });
          }}
        >
          {[
            ["current", "Current password"],
            ["next", "New password"],
            ["confirm", "Confirm new password"],
          ].map(([name, label]) => (
            <PasswordField key={name} name={name} label={label} />
          ))}
          <button className={button}>Change password</button>
        </form>
      </Card>
    </div>
  );
}

const tabs = [
  ["Overview", BarChart3],
  ["Inquiries", Inbox],
  ["Project chart", ChartPie],
  ["Gallery", Images],
  ["Portfolio", BriefcaseBusiness],
  ["Change password", LockKeyhole],
  ["Change login email", Mail],
] as const;
export function App1({ data }: { data: Dashboard }) {
  const [selected, setSelected] = useState<number>();
  const [tab, setTab] = useState(0);
  const [menu, toggle] = useState(false);
  const { save, busy, notice, setNotice } = useSave();
  function go(i: number, inquiryId?: number) {
    setSelected(inquiryId);
    setTab(i);
    toggle(false);
    setNotice("");
    window.scrollTo(0, 0);
  }
  return (
    <div className="min-h-screen bg-white text-sm text-zinc-900 lg:flex">
      <aside
        className={
          (menu ? "block" : "hidden") +
          " bg-[#18181B] p-5 text-white lg:sticky lg:top-0 lg:block lg:h-screen lg:w-60 lg:shrink-0"
        }
      >
        <p className="mb-10 mt-3 px-3 font-sans text-3xl text-white">
          Mrida Infra
        </p>
        <nav className="space-y-2">
          {tabs.map(([label, Icon], i) => (
            <button
              key={label}
              onClick={() => go(i)}
              className={
                "flex w-full items-center gap-3 rounded-lg p-3 " +
                (i === tab
                  ? "bg-white text-zinc-950"
                  : "hover:bg-white/10")
              }
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>
        <button
          className="mt-10 flex items-center gap-3 p-3"
          onClick={() => save({ action: "logout" })}
        >
          Sign out
        </button>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 flex min-h-16 flex-wrap items-center gap-3 border-b bg-white px-4 sm:px-8">
          <button
            className="lg:hidden"
            aria-label="Toggle navigation"
            onClick={() => toggle(!menu)}
          >
            <Menu />
          </button>
          <h1 className="text-lg font-semibold">{tabs[tab][0]}</h1>
          <button
            aria-label="Refresh dashboard"
            className="ml-auto"
            onClick={() => location.reload()}
          >
            Refresh
          </button>
          <a
            href="/"
            target="_blank"
            rel="noopener"
            className="flex items-center gap-1"
          >
            View site
          </a>
        </header>
        <main className="mx-auto max-w-7xl p-4 sm:p-8">
          {(busy || notice) && (
            <div
              role="status"
              className="sticky top-16 z-10 mb-4 flex justify-between rounded-lg bg-zinc-800 p-3 text-white"
            >
              {busy ? "Saving…" : notice}
              <button onClick={() => setNotice("")}>Dismiss</button>
            </div>
          )}
          <fieldset disabled={busy} className="min-w-0 space-y-5">
            {tab === 0 ? (
              <Overview data={data} open={(id) => go(1, id)} />
            ) : tab === 1 ? (
              <InboxList
                items={data.inquiries}
                save={save}
                selected={selected}
                showAll={() => go(1)}
              />
            ) : tab === 2 ? (
              <ChartEditor site={data.site} save={save} />
            ) : tab === 5 ? (
              <PasswordForm save={save} />
            ) : tab === 6 ? (
              <EmailForm save={save} email={data.loginEmail} />
            ) : (
              <Photos
                key={tab}
                site={data.site}
                portfolio={tab === 4}
                save={save}
              />
            )}
          </fieldset>
        </main>
      </div>
    </div>
  );
}
export default App1;
