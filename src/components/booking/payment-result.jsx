"use client";
import {useCallback,useEffect,useState} from "react";
import Link from "next/link";
import {CheckCircle2,Clock,AlertCircle} from "lucide-react";
import {api} from "@/lib/api";
import {taka} from "./time";
export default function PaymentResult({kind,tranId}){
 const [payment,setPayment]=useState(null),[error,setError]=useState("");
 const reload=useCallback(async()=>{if(!tranId)return;try{setPayment((await api("/payments/status/"+encodeURIComponent(tranId))).payment);setError("")}catch(e){setError(e.message)}},[tranId]);
 useEffect(()=>{const t=setTimeout(()=>void reload(),0);const interval=setInterval(reload,5000);return()=>{clearTimeout(t);clearInterval(interval)}},[reload]);
 const paid=payment?.status==="paid"&&payment.appointmentStatus==="confirmed",review=payment?.status==="review";
 const Icon=paid?CheckCircle2:review||kind!=="success"?AlertCircle:Clock;
 const title=paid?"Appointment confirmed":review?"Payment requires review":kind==="cancel"?"Checkout cancelled":kind==="fail"?"Payment not confirmed":"Checking your payment";
 return <section className="mx-auto max-w-xl rounded-[2rem] border bg-white p-8"><div className="grid size-16 place-items-center rounded-2xl bg-[#e3f2e9] text-primary"><Icon size={35}/></div><h1 className="mt-5 text-3xl font-extrabold">{title}</h1>
 <p className="mt-3 leading-7 text-slate-600">{paid?"The server verified the sandbox payment and confirmed your slot.":review?"A verified payment needs review. The slot is not confirmed by this payment. Contact support with the transaction reference.":"A gateway return is not proof of payment. Your server-verified status appears below when available. You may check or cancel pending appointments from your dashboard."}</p>
 {tranId&&<p className="mt-3 break-all text-xs text-slate-500">Transaction: {tranId}</p>}
 {payment&&<dl className="mt-5 grid grid-cols-2 gap-4 rounded-2xl bg-background p-4"><div><dt className="text-sm text-slate-600">Amount</dt><dd className="font-extrabold">{taka(payment.amount)}</dd></div><div><dt className="text-sm text-slate-600">Payment</dt><dd className="font-bold capitalize">{payment.status}</dd></div><div><dt className="text-sm text-slate-600">Appointment</dt><dd className="font-bold capitalize">{payment.appointmentStatus}</dd></div></dl>}
 {error&&<p role="alert" className="mt-3 text-sm text-rose-700">{error} <Link href="/login" className="underline">Sign in if needed</Link></p>}
 {!payment&&!error&&tranId&&<p role="status" className="mt-3">Checking server status…</p>}
 <div className="mt-6 flex flex-wrap gap-3"><Link href="/dashboard/patient/appointments" className="rounded-full bg-primary px-5 py-3 text-sm font-bold text-white">My appointments</Link><button onClick={reload} className="rounded-full border px-5 py-3 text-sm font-bold" disabled={!tranId}>Refresh status</button>{review&&<Link href="/contact" className="rounded-full border px-5 py-3 text-sm font-bold">Contact support</Link>}</div></section>
}
