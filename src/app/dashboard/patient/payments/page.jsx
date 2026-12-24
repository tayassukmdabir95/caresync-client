"use client";
import {useCallback,useEffect,useState} from "react";
import {CreditCard,Download,ReceiptText,RefreshCw} from "lucide-react";
import {toast} from "sonner";
import {api} from "@/lib/api";
import {downloadPdf} from "@/lib/download";
import {Button} from "@/components/ui/button";
import {Field} from "@/components/ui/field";
import {taka} from "@/components/booking/time";
export default function Page(){
 const [rows,setRows]=useState(null),[error,setError]=useState(""),[filter,setFilter]=useState(""),[busy,setBusy]=useState("");
 const reload=useCallback(async()=>{try{setRows((await api("/payments")).payments);setError("")}catch(e){setError(e.message)}},[]);
 useEffect(()=>{const t=setTimeout(()=>void reload(),0);return()=>clearTimeout(t)},[reload]);
 async function download(p){setBusy(p.id);try{await downloadPdf("/payments/"+p.id+"/invoice/pdf","caresync-receipt-"+p.id+".pdf");toast.success("Receipt downloaded")}catch(e){toast.error(e.message)}finally{setBusy("")}}
 const shown=rows?.filter(p=>!filter||p.status===filter),paid=rows?.filter(p=>p.status==="paid")||[];
 return <section className="space-y-5"><div className="monitor rounded-3xl p-6 text-white"><CreditCard size={32} className="text-lime-200"/><h1 className="mt-3 text-3xl font-extrabold">Payment history</h1><p className="mt-2 text-sm text-teal-50">Track your sandbox transactions and download verified receipts.</p><Button variant="light" className="mt-4" onClick={reload}><RefreshCw size={16}/> Refresh</Button></div><div className="grid gap-3 sm:grid-cols-2"><div className="rounded-2xl border bg-white p-5"><p className="text-sm text-slate-600">Verified payments (latest 200)</p><p className="mt-2 text-3xl font-extrabold">{taka(paid.reduce((n,p)=>n+p.amount,0))}</p></div><div className="rounded-2xl border bg-white p-5"><p className="text-sm text-slate-600">Paid receipts</p><p className="mt-2 text-3xl font-extrabold">{paid.length}</p></div></div>
 <Field label="Payment status" as="select" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All transactions</option>{["paid","initiating","initiated","init-error","review"].map(s=><option key={s} value={s}>{s}</option>)}</Field>
 {error&&<p role="alert" className="text-rose-700">{error}</p>}{!rows&&!error&&<p role="status">Loading payments…</p>}{shown?.length===0&&<p className="rounded-2xl border bg-white p-5">No payments in this view.</p>}
 {shown?.map(p=><article key={p.id} className="flex flex-wrap items-start justify-between gap-4 rounded-3xl border bg-white p-5"><div className="min-w-0"><div className="flex items-center gap-2"><ReceiptText size={20} className="text-primary"/><h2 className="font-extrabold">{p.doctorName}</h2></div><p className="mt-2 text-sm text-slate-600">{p.clinic} · {p.date}</p><p className="mt-1 break-all font-mono text-xs text-slate-500">{p.tranId}</p><p className="mt-2 text-xs text-slate-600">{new Date(p.createdAt).toLocaleString("en-BD",{timeZone:"Asia/Dhaka"})}</p></div><div className="space-y-2"><p className="text-xl font-extrabold">{taka(p.amount)}</p><span className={"inline-block rounded-full px-3 py-1 text-xs font-bold capitalize "+(p.status==="paid"?"bg-emerald-100 text-emerald-900":"bg-amber-100 text-amber-900")}>{p.status}</span>{p.status==="paid"&&<Button disabled={busy===p.id} onClick={()=>download(p)}><Download size={16}/> {busy===p.id?"Downloading…":"Download PDF"}</Button>}</div></article>)}</section>
}
