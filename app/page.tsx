"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

const CARD_ACCENTS = [
  "bg-sky-50 text-sky-700",
  "bg-violet-50 text-violet-700",
  "bg-amber-50 text-amber-700",
  "bg-rose-50 text-rose-700",
  "bg-cyan-50 text-cyan-700",
  "bg-orange-50 text-orange-700",
];

const CARD_ICONS = ["P", "E", "C", "M", "I", "A"];

export default function Home() {
  const [stats, setStats] = useState({ p: 0, e: 0, c: 0, m: 0, i: 0, a: 0 });
  const [dbDown, setDbDown] = useState(false);
  const [docName, setDocName] = useState("");
  const reload = () => {
    api.stats().then(setStats).catch(() => setDbDown(true));
    api.me().then((d) => { if (d.user) setDocName(d.user.displayName); }).catch(() => {});
  };
  useEffect(reload, []);
  const cards = [
    { n: "Patients", v: stats.p, h: "/patients", d: "Persistent ID, duplicates review" },
    { n: "Encounters", v: stats.e, h: "/patients", d: "Every visit preserved separately" },
    { n: "Conditions", v: stats.c, h: "/patients", d: "Evolving disease histories" },
    { n: "Medications", v: stats.m, h: "/patients", d: "Purpose, changes, outcomes" },
    { n: "Investigations", v: stats.i, h: "/patients", d: "Compare values over time" },
    { n: "Allergy alerts", v: stats.a, h: "/alerts", d: "Safety warnings, overdue follow-ups" },
  ];
  return (
    <div className="grid gap-5">
      <section className="hero px-6 py-7 sm:px-10 sm:py-9">
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-300"></span>
            Clinical overview
          </div>
          <h1 className="mt-4 text-3xl sm:text-[42px] sm:leading-[1.08] font-extrabold tracking-tight">
            Every patient&apos;s story,<br className="hidden sm:block" /> in one clear view.
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-6 text-emerald-100/85">
            Manage lifetime histories, recent encounters and clinical alerts with a complete, traceable record.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link href="/patients/new" className="btn bg-white text-pine-950 hover:bg-emerald-50 px-5 font-extrabold">
              <span className="text-lg leading-none">+</span> Register patient
            </Link>
            <Link href="/patients" className="btn border border-white/25 bg-white/10 text-white hover:bg-white/15 px-5">
              Search records
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
        <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 lg:grid h-44 w-44 place-items-center rounded-full border border-white/15 bg-white/5">
          <div className="grid h-32 w-32 place-items-center rounded-full border border-white/20 bg-white/10">
            <span className="text-6xl font-light text-white/90">+</span>
          </div>
        </div>
      </section>
      {dbDown && (
        <div className="alert-warn !border-rose-300">
          Cannot reach Postgres. Start it and set <code>DATABASE_URL</code> in <code>.env.local</code>, then restart <code>npm run dev</code>. See <code>SETUP_POSTGRES.md</code>.
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { label: "Active records", value: stats.p, note: "Total patients", tone: "text-sky-700", bg: "bg-sky-50" },
          { label: "Encounters", value: stats.e, note: "Visits recorded", tone: "text-violet-700", bg: "bg-violet-50" },
          { label: "Open alerts", value: stats.a, note: "Needs attention", tone: "text-orange-700", bg: "bg-orange-50" },
        ].map((item) => (
          <div key={item.label} className="card flex items-center gap-4 !p-4 sm:!p-5">
            <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${item.bg} ${item.tone}`}>
              <span className="text-sm font-extrabold">{item.label === "Active records" ? "PT" : item.label === "Encounters" ? "EC" : "!"}</span>
            </div>
            <div>
              <div className="text-2xl font-extrabold tracking-tight text-pine-950">{item.value}</div>
              <div className="text-xs font-bold text-stone-700">{item.label}</div>
              <div className="text-[11px] text-stone-400">{item.note}</div>
            </div>
          </div>
        ))}
      </div>
      <div>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700">System overview</p>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight text-pine-950">Medical records</h2>
          </div>
          <Link href="/patients" className="text-sm font-bold text-emerald-700 hover:text-emerald-900">View all →</Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {cards.map((c, i) => (
          <Link key={c.n} href={c.h} className="card card-hover group">
            <div className="flex items-center justify-between">
              <div className={`grid h-10 w-10 place-items-center rounded-xl ${CARD_ACCENTS[i]} text-xs font-extrabold`}>{CARD_ICONS[i]}</div>
              <span className="text-stone-300 transition group-hover:translate-x-0.5 group-hover:text-emerald-700" aria-hidden>→</span>
            </div>
            <div className="mt-5 text-3xl sm:text-4xl font-extrabold tracking-tight text-pine-950">{c.v}</div>
            <div className="font-bold text-sm sm:text-base mt-1 text-stone-800">{c.n}</div>
            <div className="text-xs text-stone-500 mt-1">{c.d}</div>
          </Link>
        ))}
        </div>
      </div>
      <div className="grid md:grid-cols-[1.35fr_0.65fr] gap-3">
        <div className="card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700">Quick workflow</p>
              <h2 className="mt-1 text-lg font-extrabold text-pine-950">Returning patient</h2>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">4 steps</span>
          </div>
          <div className="mt-5 grid sm:grid-cols-4 gap-3">
            {["Search patient", "Verify identity", "Review history", "Add encounter"].map((step, i) => (
              <div key={step} className="rounded-2xl border border-stone-200 bg-stone-50/60 p-3">
                <div className="grid h-7 w-7 place-items-center rounded-full bg-pine-800 text-xs font-bold text-white">{i + 1}</div>
                <div className="mt-3 text-xs font-bold leading-5 text-stone-700">{step}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700">Signed in</p>
          <div className="mt-3 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-pine-800 text-sm font-bold text-white">
              {(docName || "Dr").slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="truncate font-extrabold text-pine-950">{docName || "Doctor"}</div>
              <div className="text-xs text-stone-500">Clinical account</div>
            </div>
          </div>
          <Link href="/audit" className="btn-ghost mt-5 w-full text-sm">View audit trail</Link>
        </div>
      </div>
    </div>
  );
}
