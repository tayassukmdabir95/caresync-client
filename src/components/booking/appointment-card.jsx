"use client";
import {useState} from "react";
import Link from "next/link";
import {CalendarDays,Clock} from "lucide-react";
import {toast} from "sonner";
import {api} from "@/lib/api";
import {jsonOptions} from "@/lib/files";
import {Button} from "@/components/ui/button";
import {Dialog} from "@/components/ui/dialog";
import {niceDate,taka,modes} from "./time";
import Checkout from "./checkout";
const styles={pending:"bg-amber-100 text-amber-900",confirmed:"bg-emerald-100 text-emerald-900",completed:"bg-blue-100 text-blue-900",cancelled:"bg-slate-100 text-slate-700","in-progress":"bg-blue-100 text-blue-900"};
export default function AppointmentCard({a,reload,detail=false}){
 const [open,setOpen]=useState(false),[busy,setBusy]=useState(false);
 async function cancel(){setBusy(true);try{await api("/appointments/"+a.id+"/cancel",jsonOptions("PATCH",{}));toast.success("Appointment cancelled");setOpen(false);await reload()}catch(e){toast.error(e.message)}finally{setBusy(false)}}
 return <article className="rounded-3xl border bg-white p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-extrabold">{a.doctorName}</h2><p className="mt-1 text-sm text-slate-600">{a.clinic} · {modes[a.mode]}</p></div><span className={"rounded-full px-3 py-1 text-sm font-bold capitalize "+(styles[a.status]||"bg-slate-100")}>{a.status}</span></div><div className="mt-4 grid gap-2 text-sm sm:grid-cols-2"><p className="flex items-center gap-2"><CalendarDays size={17}/>{niceDate(a.date)}</p><p className="flex items-center gap-2"><Clock size={17}/>{a.startTime}–{a.endTime} (Bangladesh time)</p><p>Fee: <strong>{taka(a.fee)}</strong></p><p>Payment: <strong className="capitalize">{a.paymentStatus}</strong></p></div>
 {a.status==="pending"&&<p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm">Hold until {new Date(a.holdUntil).toLocaleTimeString("en-BD",{timeZone:"Asia/Dhaka"})} Bangladesh time.</p>}
 {a.cancelReason&&<p className="mt-3 text-sm text-slate-600">{a.cancelReason}</p>}
 {a.paymentStatus==="review"&&<p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm">Payment needs review. Contact support; do not pay again for this booking.</p>}
 {detail&&<div className="mt-4 rounded-xl bg-background p-4"><p className="text-sm font-bold">Reason for visit</p><p className="mt-1 whitespace-pre-wrap break-words text-sm">{a.symptoms||"Not provided"}</p><p className="mt-3 break-all text-xs text-slate-500">Appointment: {a.id}</p></div>}
 {a.status==="pending"&&a.paymentStatus==="unpaid"&&<Checkout appointmentId={a.id}/>}
 <div className="mt-4 flex flex-wrap gap-3">{!detail&&<Link className="rounded-full border px-4 py-2 text-sm font-bold text-primary" href={"/dashboard/patient/appointments/"+a.id}>View details</Link>}{a.status==="pending"&&<Button type="button" className="bg-slate-700" onClick={()=>setOpen(true)}>Cancel pending appointment</Button>}</div>
 <Dialog title="Cancel appointment?" open={open} onClose={()=>!busy&&setOpen(false)}><p className="mb-4 text-sm">This releases your pending slot. If a gateway payment is still processing, it may require manual review. Confirmed visits cannot be cancelled here.</p><Button disabled={busy} onClick={cancel}>Confirm cancellation</Button></Dialog>
 </article>
}
