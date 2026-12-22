"use client";
import {useState} from "react";
import {Button} from "@/components/ui/button";
import {Field} from "@/components/ui/field";
import {Dialog} from "@/components/ui/dialog";
import {useAdmin} from "@/components/admin/use-admin";
import Status from "@/components/admin/status";

export default function Users(){
 const {rows,error,busy,mutate,reload}=useAdmin("users");
 const [search,setSearch]=useState(""),[target,setTarget]=useState(null),[role,setRole]=useState("patient");
 async function save(e){e.preventDefault();if(await mutate("users/"+target._id,{role}))setTarget(null)}
 const shown=rows?.filter(x=>(x.name+" "+x.email+" "+x.role).toLowerCase().includes(search.toLowerCase()));
 return <section>
  <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-3xl font-extrabold">User management</h1><Button onClick={reload}>Refresh</Button></div>
  <div className="my-5"><Field label="Search accounts" value={search} placeholder="Name, email or role" onChange={e=>setSearch(e.target.value)}/></div>
  {error&&<p role="alert">{error}</p>}{!rows&&!error&&<p role="status">Loading users…</p>}
  {shown?.length===0&&<p>No matching accounts.</p>}
  <div className="grid gap-3">{shown?.map(u=><article key={u._id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-white p-4">
    <div className="min-w-0"><p className="font-bold">{u.name}</p><p className="break-all text-sm text-slate-600">{u.email}</p><div className="mt-2 flex gap-2"><Status value={u.role}/><Status value={u.status}/></div></div>
    {u.role==="admin"?<span className="text-xs text-slate-500">Protected administrator</span>:<div className="flex flex-wrap gap-2">
     <Button disabled={busy} onClick={()=>{setTarget(u);setRole(u.role)}}>Change role</Button>
     <Button disabled={busy} className="bg-slate-700 hover:bg-slate-900" onClick={()=>mutate("users/"+u._id,{status:u.status==="active"?"suspended":"active"})}>{u.status==="active"?"Suspend":"Reactivate"}</Button>
    </div>}
  </article>)}</div>
  <Dialog title="Change account role" open={!!target} onClose={()=>setTarget(null)}>
    <form onSubmit={save} className="grid gap-4">
      <p className="text-sm">{target?.email}</p>
      <p className="rounded-xl bg-amber-50 p-3 text-sm">Changing roles revokes sessions and resets any doctor application. Admin accounts cannot be changed in this interface.</p>
      <Field label="New role" as="select" value={role} onChange={e=>setRole(e.target.value)}><option value="patient">Patient</option><option value="operator">Operator</option><option value="admin">Admin</option></Field>
      <Button disabled={busy||role===target?.role}>Confirm role change</Button>
    </form>
  </Dialog>
 </section>
}
