import {apiUrl} from "./api";
export async function downloadPdf(path,name){
 const res=await fetch(apiUrl+path,{credentials:"include",cache:"no-store"});
 if(!res.ok){const body=await res.json().catch(()=>({}));throw new Error(body.message||"Download unavailable")}
 if(!res.headers.get("content-type")?.includes("application/pdf"))throw new Error("Unexpected download format");
 const url=URL.createObjectURL(await res.blob()),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
