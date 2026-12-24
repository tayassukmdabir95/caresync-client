import {Search,CalendarDays,CreditCard,Video} from "lucide-react";
import Link from "next/link";
const steps=[
 [Search,"Find your doctor","Browse approved specialists by department, city or consultation fee."],
 [CalendarDays,"Pick a time","Choose an available in-person or online consultation slot."],
 [CreditCard,"Confirm payment","Review the fee and complete checkout to confirm your appointment."],
 [Video,"Get your consultation","Attend your appointment and access your visit information afterward."],
];
export default function Journey({standalone=false}){
 return <section className="rounded-[2rem] border border-border bg-[#eaf5f0] p-6 sm:p-10">
  <div className="mb-7 flex flex-wrap items-end justify-between gap-3"><div>{standalone?<h1 className="text-4xl font-extrabold">How CareSync works</h1>:<h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Four steps to your next visit</h2>}<p className="mt-2 text-slate-600">From finding a specialist to attending your consultation.</p></div><Link href="/doctors" className="rounded-full bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-teal-900">Find a specialist</Link></div>
  <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([Icon,title,desc],i)=><li key={title} className="relative rounded-2xl bg-white p-5"><div className="flex items-center justify-between"><span className="grid size-12 place-items-center rounded-xl bg-[#0c3e3c] text-lime-200"><Icon size={23}/></span><span className="font-extrabold text-primary">0{i+1}</span></div><h3 className="mt-5 text-lg font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p></li>)}</ol>
 </section>
}
