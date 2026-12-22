"use client";
import { useState,useEffect,useCallback } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { jsonOptions } from "@/lib/files";

export function useAdmin(kind) {
 const [rows,setRows]=useState(null),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 const reload=useCallback(async()=>{setError("");try{const data=await api("/admin/"+kind);setRows(data[kind]);}catch(e){setError(e.message)}},[kind]);
 useEffect(()=>{const timer=setTimeout(()=>void reload(),0);return()=>clearTimeout(timer)},[reload]);
 async function mutate(path,body) {
  setBusy(true);
  try{const data=await api("/admin/"+path,jsonOptions("PATCH",body));toast.success(data.message);await reload();return true}
  catch(e){toast.error(e.message);await reload();return false}finally{setBusy(false)}
 }
 return {rows,error,busy,reload,mutate};
}
