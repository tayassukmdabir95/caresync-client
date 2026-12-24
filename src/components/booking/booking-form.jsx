"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {CalendarDays,Clock,Video,MapPin} from "lucide-react";
import {toast} from "sonner";
import {api} from "@/lib/api";
import {jsonOptions} from "@/lib/files";
import {Field} from "@/components/ui/field";
import {Button} from "@/components/ui/button";
import Checkout from "./checkout";
import {niceDate,taka,modes} from "./time";

export default function BookingForm({doctorId}){
 const [data,setData]=useState(null),[error,setError]=useState(""),[selected,setSelected]=useState(""),[symptoms,setSymptoms]=useState(""),[busy,setBusy]=useState(false),[appointment,setAppointment]=useState(null),[mode,setMode]=useState("");
 useEffect(()=>{const c=new AbortController();Promise.all([api("/doctors/"+doctorId,{signal:c.signal}),api("/doctors/"+doctorId+"/slots",{signal:c.signal})]).then(([d,s])=>setData({doctor:d.doctor,slots:s.slots})).catch(e=>{if(!c.signal.aborted)setError(e.message)});return()=>c.abort()},[doctorId]);
 const slot=data?.slots.find(s=>s.id===selected);
 async function reserve(e){e.preventDefault();if(!slot||busy)return;setBusy(true);try{const result=await api("/appointments",jsonOptions("POST",{slotId:slot.id,symptoms}));setAppointment(result.appointment);toast.success("Slot reserved")}catch(e){toast.error(e.message);try{setData(d=>d&&({...d,slots:[]}));const s=await api("/doctors/"+doctorId+"/slots");setData(d=>d&&({...d,slots:s.slots}));setSelected("")}catch{}}finally{setBusy(false)}}
 if(error)return <section><h1 className="text-2xl font-bold">Booking unavailable</h1><p role="alert">{error}</p><Link href="/doctors" className="text-primary underline">Return to specialists</Link></section>;
 if(!data)return <p role="status">Loading availability…</p>;
 const shown=data.slots.filter(s=>!mode||s.mode===mode);
 return <section className="mx-auto max-w-5xl"><Link href={"/doctors/"+doctorId} className="font-bold text-primary">← Specialist profile</Link><div className="monitor mt-5 rounded-3xl p-7 text-white"><CalendarDays className="text-lime-200" size={35}/><h1 className="mt-3 text-3xl font-extrabold">Book your consultation</h1><p className="mt-2 text-teal-50">{data.doctor.name} · {data.doctor.department}</p><p className="mt-1 text-sm text-teal-50">{data.doctor.clinic}, {data.doctor.city}</p></div>
 {appointment?<div className="mt-6 rounded-3xl border bg-white p-6"><h2 className="text-2xl font-extrabold text-primary">Slot reserved</h2><p className="mt-3">Your pending appointment is held until {new Date(appointment.holdUntil).toLocaleTimeString("en-BD",{timeZone:"Asia/Dhaka"})} Bangladesh time.</p><p className="mt-2 text-sm text-slate-600">Complete sandbox checkout to confirm this appointment.</p><p className="mt-3 text-xl font-extrabold">{taka(appointment.fee)}</p><Checkout appointmentId={appointment.id}/><p className="mt-3 font-mono text-xs break-all">Reference: {appointment.id}</p></div>:<form onSubmit={reserve} className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]"><div className="space-y-4 rounded-3xl border bg-white p-6"><h2 className="text-xl font-extrabold">Select an available slot</h2><p className="text-sm text-slate-600">Times are in Bangladesh standard time.</p><Field label="Consultation mode" as="select" value={mode} onChange={e=>{setMode(e.target.value);setSelected("")}}><option value="">All modes</option><option value="in-person">In person</option><option value="online">Online</option></Field>
 {!shown.length&&<p className="rounded-xl bg-background p-4 text-sm">No future slots in this view. Check again later.</p>}
 <fieldset className="grid gap-3"><legend className="sr-only">Available slots</legend>{shown.map(s=><label key={s.id} className={"flex cursor-pointer items-start gap-3 rounded-2xl border p-4 "+(selected===s.id?"border-primary bg-teal-50":"border-border")}><input type="radio" name="slot" className="mt-1 accent-teal-700" value={s.id} checked={selected===s.id} onChange={()=>setSelected(s.id)} required/><span className="min-w-0 flex-1"><strong>{niceDate(s.date)}</strong><span className="mt-1 flex items-center gap-2 text-sm"><Clock size={15}/>{s.startTime}–{s.endTime}</span><span className="mt-1 flex items-center gap-2 text-sm text-slate-600">{s.mode==="online"?<Video size={15}/>:<MapPin size={15}/>} {modes[s.mode]}</span></span><strong className="text-primary">{taka(s.fee)}</strong></label>)}</fieldset>
 <Field label="Reason for visit (optional)" as="textarea" rows={3} maxLength={1000} value={symptoms} onChange={e=>setSymptoms(e.target.value)} hint="For this educational prototype, enter fictional information only. Do not upload medical records."/>
 </div><aside className="rounded-3xl border bg-white p-6"><h2 className="text-xl font-extrabold">Booking summary</h2>{slot?<><p className="mt-3">{niceDate(slot.date)} · {slot.startTime}</p><p className="text-sm text-slate-600">{modes[slot.mode]}</p><p className="mt-4 text-3xl font-extrabold">{taka(slot.fee)}</p></>:<p className="mt-3 text-sm text-slate-600">Select a slot to view the fee.</p>}<p className="mt-4 text-sm leading-6 text-slate-600">The slot is held for up to 20 minutes or until its start time, whichever comes first. Payment is required for confirmation.</p><Button className="mt-5 w-full" disabled={!slot||busy}>{busy?"Reserving…":"Reserve slot"}</Button></aside></form>}
 </section>
}
