"use client";
import {useState} from "react";
import {CreditCard} from "lucide-react";
import {toast} from "sonner";
import {api} from "@/lib/api";
import {jsonOptions} from "@/lib/files";
import {Button} from "@/components/ui/button";
export default function Checkout({appointmentId}){
 const [busy,setBusy]=useState(false),[error,setError]=useState("");
 async function pay(){
  setBusy(true);setError("");
  try{const {gatewayUrl}=await api("/payments/initiate",jsonOptions("POST",{appointmentId}));const url=new URL(gatewayUrl);if(url.origin!=="https://sandbox.sslcommerz.com")throw new Error("Invalid gateway URL");window.location.assign(url.href)}
  catch(e){setError(e.message);toast.error(e.message);setBusy(false)}
 }
 return <div className="mt-4"><Button disabled={busy} onClick={pay} type="button"><CreditCard size={17}/>{busy?"Opening sandbox…":"Pay with SSLCommerz"}</Button><p className="mt-2 text-xs text-slate-600">Sandbox only — use test payment details, never a real card.</p>{error&&<p role="alert" className="mt-2 text-sm text-rose-700">{error}</p>}</div>
}
