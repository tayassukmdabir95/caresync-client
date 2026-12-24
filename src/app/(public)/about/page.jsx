import Link from "next/link";
import {ArrowUpRight,ShieldCheck,HeartHandshake,Stethoscope,ClipboardCheck,LockKeyhole,Building2,UsersRound} from "lucide-react";
import ClinicDirectory from "@/components/home/clinic-directory";
export const metadata={title:"About CareSync"};
const standards=[
 [ShieldCheck,"Verified profiles","Specialists submit credentials for administrator review before being listed publicly."],
 [ClipboardCheck,"Transparent appointments","Our workflow is designed around clear fees, available slots and traceable confirmations."],
 [LockKeyhole,"Privacy by design","Account permissions separate patient, specialist and administrator access."],
 [HeartHandshake,"Patient-first access","Information is organized to help people make informed choices about care."]
];
const advisory=[
 [Stethoscope,"Clinical guidance","Specialist review of medical information and care pathways."],
 [UsersRound,"Patient experience","Accessible interfaces and clear communication throughout the care journey."],
 [Building2,"Clinic operations","Consistent scheduling, directory information and consultation workflows."]
];
export default function Page(){
 return <div className="space-y-12">
  <section className="monitor grid gap-7 rounded-[2rem] p-7 text-white md:grid-cols-[1.35fr_1fr] md:p-12"><div><h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">Healthcare should be easier to navigate.</h1><p className="mt-5 max-w-xl leading-7 text-teal-50/80">CareSync is a student-built platform bringing specialist discovery, consultation scheduling and healthcare information into one accessible experience.</p><Link href="/doctors" className="mt-6 inline-flex items-center gap-2 rounded-full bg-lime-200 px-5 py-3 font-bold text-[#0b302f]">Explore specialists <ArrowUpRight size={18}/></Link></div><div className="grid gap-3"><article className="rounded-2xl border border-white/20 bg-white/10 p-5"><h2 className="text-xl font-extrabold text-lime-200">Our vision</h2><p className="mt-2 text-sm leading-6 text-teal-50">A future where discovering appropriate care and understanding consultation costs feels simple and transparent.</p></article><article className="rounded-2xl border border-white/20 bg-white/10 p-5"><h2 className="text-xl font-extrabold text-lime-200">Our mission</h2><p className="mt-2 text-sm leading-6 text-teal-50">Connect patients with approved specialist profiles and give clinics practical digital tools to organize consultations.</p></article></div></section>
  <section><h2 className="mb-5 text-3xl font-extrabold">Core clinical standards</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{standards.map(([Icon,title,body])=><article key={title} className="rounded-3xl border bg-white p-5"><Icon className="text-primary" size={31}/><h3 className="mt-4 font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{body}</p></article>)}</div></section>
  <section className="rounded-[2rem] bg-[#e5f1eb] p-6 sm:p-9"><h2 className="text-3xl font-extrabold">Healthcare advisory team</h2><p className="mt-3 max-w-2xl text-slate-700">These are the advisory roles envisioned for CareSync. The academic prototype does not claim to have appointed clinicians or institutional advisers.</p><div className="mt-6 grid gap-3 md:grid-cols-3">{advisory.map(([Icon,title,body])=><article key={title} className="rounded-2xl bg-white p-5"><Icon className="text-primary" size={27}/><h3 className="mt-3 font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{body}</p></article>)}</div></section>
  <section><h2 className="text-3xl font-extrabold">Medical centers and partnerships</h2><p className="mt-3 text-slate-600">Explore the clinics recorded in our directory. Sample listings are for demonstration; inclusion does not establish a real-world partnership.</p><div className="mt-6"><ClinicDirectory compact/></div></section>
  <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border bg-white p-6"><div><h2 className="text-xl font-extrabold">Have a question about CareSync?</h2><p className="mt-1 text-sm text-slate-600">Contact our platform support through the ticket form.</p></div><Link href="/contact" className="rounded-full bg-primary px-5 py-3 font-bold text-white">Contact support</Link></section>
 </div>
}
