"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Building2, CalendarDays, MapPin, Stethoscope } from "lucide-react";
import DoctorCard from "@/components/doctors/doctor-card";
import { api } from "@/lib/api";

const descriptions = {
  cardiology: "Heart and blood vessel care, including blood pressure checks, heart rhythm assessments and follow-up visits.",
  neurology: "Care for the brain, spine and nerves, including consultations about headaches, seizures and movement disorders.",
  pediatrics: "Care for infants, children and teens, from growth and development checks to common childhood illnesses.",
  dermatology: "Skin, hair and nail consultations, including care for acne, eczema and recurring rashes.",
  orthopedics: "Bone, joint and muscle care, including sports injuries, mobility concerns and recovery after fractures.",
  "general-medicine": "A starting point for routine checkups, new symptoms and ongoing care for conditions such as diabetes and high blood pressure."
};

function useResource(path) {
  const [state, setState] = useState(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    api(path, { signal }).then(data => {
      if (!signal.aborted) setState({ path, data });
    }).catch(error => {
      if (!signal.aborted) setState({ path, error: error.message || "Please try again." });
    });
    return () => controller.abort();
  }, [path, attempt]);
  function retry() {
    setState(null);
    setAttempt(n => n + 1);
  }
  return { ...(state?.path === path ? state : {}), retry };
}

function Retry({ message, onRetry }) {
  return <div role="alert" className="text-sm">
    {message} <button type="button" className="font-bold text-primary underline" onClick={onRetry}>Try again</button>
  </div>;
}

const dateLabel = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dhaka", weekday: "short", day: "numeric", month: "short"
});

function Schedule({ doctor }) {
  const { data, error, retry } = useResource("/doctors/" + encodeURIComponent(doctor.id) + "/slots");
  if (error) return <Retry message="Could not load times." onRetry={retry} />;
  if (!data) return <p role="status">Checking availability…</p>;
  const slots = data.slots;
  if (!slots.length) return <div className="flex flex-wrap items-center justify-between gap-2">
    <span>No upcoming slots</span>
    <button type="button" onClick={retry} className="text-primary underline">Check again</button>
  </div>;
  return <>
    <div className="flex items-center gap-2 font-bold text-primary">
      <CalendarDays size={17} aria-hidden="true" /> Next available
      <span className="ml-auto text-xs">{slots.length} {slots.length === 1 ? "slot" : "slots"}</span>
    </div>
    <ul className="my-3 space-y-2">
      {slots.slice(0, 2).map(slot => <li key={slot.id} className="flex flex-wrap justify-between gap-x-2">
        <time dateTime={slot.startAt}>{dateLabel.format(new Date(slot.startAt))} · {slot.startTime}</time>
        <span className="text-slate-600">{slot.mode === "online" ? "Online" : "In person"} · ৳{slot.fee}</span>
      </li>)}
    </ul>
    <Link href={"/book/" + doctor.id} aria-label={"Book appointment with " + doctor.name}
      className="block rounded-xl bg-primary p-3 text-center font-bold text-white hover:bg-teal-900">
      Book appointment
    </Link>
  </>;
}

function Specialists({ name }) {
  const [page, setPage] = useState(1);
  const query = new URLSearchParams({ department: name, limit: "6", page: String(page) });
  const { data, error, retry } = useResource("/doctors?" + query);
  function go(next) {
    setPage(next);
    document.getElementById("specialists")?.focus();
  }
  return <section aria-labelledby="specialists" className="mt-8">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 id="specialists" tabIndex={-1} className="scroll-mt-28 text-2xl font-extrabold">
          Specialists{data && " (" + data.total + ")"}
        </h2>
        <p className="mt-1 text-sm text-slate-600">Times are shown in Bangladesh time. Choose a slot on the booking page.</p>
      </div>
      <Link href={"/doctors?" + new URLSearchParams({ department: name })}
        className="inline-flex items-center gap-1 font-bold text-primary hover:underline">
        Filter doctors <ArrowUpRight size={17} />
      </Link>
    </div>
    {error ? <Retry message={error} onRetry={retry} /> : !data ? <p role="status">Loading specialists…</p> :
      !data.doctors.length ? <div className="rounded-3xl border border-border bg-white p-6">
        <p>No specialists to show on this page.</p>
        {page > 1 ? <button type="button" onClick={() => go(1)} className="font-bold text-primary">First page</button>
          : <Link href="/doctors" className="font-bold text-primary">Browse all specialists</Link>}
      </div> :
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {data.doctors.map(doctor => <div key={doctor.id} role="group" aria-label={doctor.name}
          className="grid min-w-0 grid-rows-[1fr_auto] rounded-[1.6rem] border border-border bg-teal-50">
          <DoctorCard doctor={doctor} />
          <div className="p-5 text-sm"><Schedule doctor={doctor} /></div>
        </div>)}
      </div>}
    {data?.totalPages > 1 && <nav aria-label="Specialist pages" className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm">
      <button type="button" disabled={page === 1} onClick={() => go(page - 1)} className="font-bold text-primary disabled:opacity-40">Previous</button>
      <span>Page {page} of {data.totalPages}</span>
      <button type="button" disabled={page >= data.totalPages} onClick={() => go(page + 1)} className="font-bold text-primary disabled:opacity-40">Next</button>
    </nav>}
  </section>;
}

export default function CatalogDetail({ kind, id }) {
  const { data, error, retry } = useResource("/" + kind + "/" + encodeURIComponent(id));
  const item = data?.item;
  const clinic = kind === "clinics";
  const Icon = clinic ? Building2 : Stethoscope;
  return <section>
    <Link href="/departments" className="mb-6 inline-flex items-center gap-2 font-bold text-primary">
      <ArrowLeft size={18} /> Clinics & departments
    </Link>
    {error ? <Retry message={error} onRetry={retry} /> : !item ? <p role="status">Loading listing…</p> : <>
      <header className="monitor rounded-[2rem] p-6 text-white sm:p-9">
        <div className="flex items-center gap-3 text-sm font-bold text-lime-200">
          <Icon size={28} /> {clinic ? "Clinic" : "Department"}{item.isDemo && " · Fictional demo"}
        </div>
        <h1 className="mt-4 break-words text-3xl font-extrabold sm:text-5xl">{item.name}</h1>
        {clinic && <p className="mt-3 flex items-center gap-2"><MapPin size={18} />{[item.area, item.city].filter(Boolean).join(", ")}</p>}
        <p className="mt-3 max-w-2xl whitespace-pre-wrap break-words leading-7 text-teal-50">
          {item.description?.trim() || (clinic ? "Explore affiliated specialists and consultation fees." :
            descriptions[item.slug || id] || "Compare specialists, consultation fees and appointment times in " + item.name + ".")}
        </p>
      </header>
      {clinic ? <Link className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary p-3 font-bold text-white"
        href={"/doctors?" + new URLSearchParams({ q: item.name, city: item.city || "" })}>
        Browse doctors <ArrowUpRight size={17} />
      </Link> : <Specialists key={item.name} name={item.name} />}
    </>}
  </section>;
}
