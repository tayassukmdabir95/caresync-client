"use client";
import {useCallback,useEffect,useState,use} from "react";
import Link from "next/link";
import {api} from "@/lib/api";
import ReviewForm from "@/components/records/review-form";
import ConsultationSummary from "@/components/records/consultation-summary";
import AppointmentCard from "@/components/booking/appointment-card";
export default function Page({params}){
 const {id}=use(params);
 const [a,setA]=useState(null),[error,setError]=useState("");
 const reload=useCallback(async()=>{try{setA((await api("/appointments/"+encodeURIComponent(id))).appointment);setError("")}catch(e){setError(e.message)}},[id]);
 useEffect(()=>{const t=setTimeout(()=>void reload(),0);const i=setInterval(reload,10000);return()=>{clearTimeout(t);clearInterval(i)}},[reload]);
 return <section className="space-y-5"><Link href="/dashboard/patient/appointments" className="font-bold text-primary">← My appointments</Link><h1 className="text-3xl font-extrabold">Appointment details</h1>{error&&<p role="alert" className="text-rose-700">{error}</p>}{!a&&!error&&<p role="status">Loading appointment…</p>}{a&&<><AppointmentCard a={a} detail reload={reload}/><ConsultationSummary key={a.id} appointment={a}/><ReviewForm key={a.id+"-review"} appointment={a}/></>}</section>;
}
