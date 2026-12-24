import {Headset,Phone,MapPin,ArrowUpRight} from "lucide-react";
import ContactForm from "@/components/support/contact-form";
export const metadata={title:"Contact support"};
export default function Page(){
 const hotline=process.env.NEXT_PUBLIC_SUPPORT_PHONE;
 return <section>
  <div className="monitor rounded-[2rem] p-7 text-white sm:p-10"><Headset size={36} className="text-lime-200"/><h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">How can we help?</h1><p className="mt-3 max-w-xl text-teal-50/80">Get help with the platform, find public health helplines or check an existing support request.</p></div>
  <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
   <ContactForm/>
   <aside className="space-y-5">
    <div className="rounded-3xl border bg-white p-6"><h2 className="flex items-center gap-2 text-xl font-extrabold"><Phone size={22} className="text-primary"/> Help and helplines</h2><div className="mt-4 rounded-2xl bg-[#fff1ed] p-4"><p className="font-bold text-rose-900">Emergency services (Bangladesh)</p><a href="tel:999" className="mt-1 block text-3xl font-extrabold text-rose-800">999</a><p className="mt-2 text-sm text-rose-900">For emergencies, contact emergency services directly. Do not wait for a support reply.</p><a href="https://www.police.gov.bd/en/hot_line_number" target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs underline">Bangladesh Police</a></div>
    <div className="mt-4 rounded-2xl bg-[#e5f1eb] p-4"><p className="font-bold">Government health information</p><a href="tel:16263" className="mt-1 block text-3xl font-extrabold text-primary">16263</a><a href="https://16263.dghs.gov.bd/" target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs underline">DGHS Shasthya Batayan</a></div>
    <p className="mt-4 text-sm leading-6 text-slate-600">CareSync platform support: {hotline?<a className="font-bold text-primary underline" href={"tel:"+hotline}>{hotline}</a>: "Use the ticket form. A dedicated phone line has not been configured."}</p></div>
    <div className="overflow-hidden rounded-3xl border bg-white"><div className="p-5"><h2 className="flex items-center gap-2 text-xl font-extrabold"><MapPin size={22} className="text-primary"/> Explore Dhaka</h2><p className="mt-2 text-sm text-slate-600">Interactive city map for orientation, not a CareSync office address.</p></div><iframe title="Interactive map of Dhaka, Bangladesh" loading="lazy" className="h-64 w-full border-0" src="https://www.openstreetmap.org/export/embed.html?bbox=90.34%2C23.70%2C90.45%2C23.83&amp;layer=mapnik" referrerPolicy="no-referrer"/><a href="https://www.openstreetmap.org/#map=12/23.765/90.395" target="_blank" rel="noreferrer" className="flex items-center gap-2 p-5 text-sm font-bold text-primary">Open larger map <ArrowUpRight size={16}/></a></div>
   </aside>
  </div>
 </section>
}
