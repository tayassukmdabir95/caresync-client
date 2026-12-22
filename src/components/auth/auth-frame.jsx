import { CalendarDays, Stethoscope, FolderHeart } from "lucide-react";

export default function AuthFrame({ children, title, intro }) {
  return (
    <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-white shadow-sm lg:grid-cols-[.9fr_1.1fr]">
      <aside className="monitor hidden flex-col justify-between gap-16 p-12 text-white lg:flex">
        <div>
          <Stethoscope size={46} className="text-lime-200" />
          <h2 className="mt-10 text-5xl font-bold leading-[1.12] tracking-tight">Your visits, <br />your records, <br /><span className="text-lime-200">one place.</span></h2>
        </div>
        <div className="grid gap-6">
          {[[CalendarDays,"Appointments","Find a specialist and choose a time."],[FolderHeart,"Consultation records","Return to your notes and prescriptions."]].map(([Icon, heading, body]) => (
            <div key={heading} className="flex gap-4">
              <Icon className="mt-1 shrink-0 text-lime-200" />
              <div><h3 className="font-bold">{heading}</h3><p className="mt-1 text-sm leading-6 text-teal-50/85">{body}</p></div>
            </div>
          ))}
        </div>
      </aside>
      <section className="min-w-0 p-5 sm:p-10 lg:p-12">
        <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
        <p className="mb-6 mt-2 text-sm text-slate-600">{intro}</p>
        {children}
      </section>
    </div>
  );
}
