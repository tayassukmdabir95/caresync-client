"use client";
import {ArrowRight,Search,MapPin,ShieldCheck,CalendarCheck,Stethoscope,HeartPulse,ArrowUpRight} from "lucide-react";
import Link from "next/link";
import {motion,useReducedMotion} from "motion/react";

export default function Hero(){
 const reduced=useReducedMotion();
 return <section className="relative isolate overflow-hidden rounded-[2rem] bg-[#0c3e3c] p-6 text-white sm:p-10 lg:p-14">
  <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_25%,#167a6f_0%,transparent_42%)]"/>
  <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
   <motion.div initial={reduced?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.5}}>
    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-lime-200"><ShieldCheck size={16}/> Find care with confidence</div>
    <h1 className="mt-6 max-w-xl text-[clamp(2.5rem,5.3vw,4.9rem)] font-extrabold leading-[1.05] tracking-[-.06em]">The right care <span className="text-lime-200">starts here.</span></h1>
    <p className="mt-5 max-w-md text-base leading-7 text-teal-50/85">Find verified specialists by department or location, explore their profiles and choose a consultation that fits your needs.</p>
    <form action="/doctors" method="get" className="mt-8 grid gap-2 rounded-2xl bg-white p-2 text-slate-800 sm:grid-cols-[1fr_1fr_auto]">
     <label className="flex min-w-0 items-center gap-2 rounded-xl bg-[#f4f8f7] px-3"><Search className="shrink-0 text-primary" size={18}/><input name="q" aria-label="Specialty or doctor" placeholder="Specialty or doctor" className="h-12 min-w-0 w-full text-sm outline-none" maxLength={100}/></label>
     <label className="flex min-w-0 items-center gap-2 rounded-xl bg-[#f4f8f7] px-3"><MapPin className="shrink-0 text-primary" size={18}/><input name="city" aria-label="City" placeholder="City" className="h-12 min-w-0 w-full text-sm outline-none" maxLength={100}/></label>
     <button className="flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-lime-200 px-4 font-extrabold text-[#0c3e3c] hover:bg-lime-100">Search <ArrowRight size={17}/></button>
    </form>
    <div className="mt-4 flex flex-wrap items-center gap-2 text-sm"><span className="text-teal-50/75">Popular</span>{["Cardiology","Pediatrics","Dermatology"].map(name=><Link key={name} href={"/doctors?department="+encodeURIComponent(name)} className="rounded-full border border-white/20 px-3 py-1.5 hover:bg-white/10">{name}</Link>)}</div>
   </motion.div>
   <motion.div initial={reduced?false:{opacity:0,x:15}} animate={{opacity:1,x:0}} transition={{duration:.6,delay:.1}} className="relative mx-auto w-full max-w-[440px]">
    <div aria-hidden="true" className="absolute inset-8 rounded-full border border-dashed border-white/20"/>
    <div className="relative ml-auto rounded-[1.75rem] border border-white/20 bg-[#d8f1e8] p-5 text-[#103b38] shadow-2xl sm:p-6">
     <div className="flex items-center justify-between gap-2"><span className="font-extrabold text-sm">Your care journey</span><span className="rounded-full bg-white p-2 text-primary"><HeartPulse size={21}/></span></div>
     <div className="my-6 rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3"><div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#0c3e3c] text-lime-200"><Stethoscope size={28}/></div><div><p className="font-bold">Explore specialists</p><p className="text-sm text-slate-500">Choose your department</p></div></div>
      <div className="mt-4 flex items-center gap-2 border-t border-border pt-4 text-sm font-semibold text-primary"><ShieldCheck size={17}/> Reviewed doctor profiles</div>
     </div>
     <Link href="/doctors" className="flex items-center justify-between gap-2 rounded-2xl bg-[#0c3e3c] p-4 font-bold text-white hover:bg-teal-900"><span className="flex items-center gap-2"><CalendarCheck size={20}/> Find a consultation</span><ArrowUpRight size={18}/></Link>
    </div>
   </motion.div>
  </div>
 </section>;
}
