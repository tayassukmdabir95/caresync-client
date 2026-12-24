import Link from "next/link";
import {CalendarDays} from "lucide-react";
export const metadata={title:"Book a slot"};
export default async function Page({params}){
 const {id}=await params;
 return <section className="mx-auto max-w-xl rounded-3xl border bg-white p-8"><CalendarDays size={36} className="text-primary"/><h1 className="mt-4 text-3xl font-extrabold">Consultation booking</h1><p className="mt-3 leading-7 text-slate-600">Appointment scheduling is not enabled yet. No slot has been reserved and no payment is required at this stage.</p><Link href={"/doctors/"+encodeURIComponent(id)} className="mt-5 inline-block font-bold text-primary underline">Return to specialist profile</Link></section>
}
