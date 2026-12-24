"use client";
import {useSyncExternalStore} from "react";
import {Moon,Sun} from "lucide-react";
const key="caresync-theme";
function subscribe(callback){window.addEventListener("caresync-theme",callback);window.addEventListener("storage",callback);return()=>{window.removeEventListener("caresync-theme",callback);window.removeEventListener("storage",callback)}}
function current(){return document.documentElement.dataset.theme==="dark"?"dark":"light"}
export default function ThemeToggle(){
 const mode=useSyncExternalStore(subscribe,current,()=>"light");
 function toggle(){const next=current()==="dark"?"light":"dark";document.documentElement.dataset.theme=next;try{localStorage.setItem(key,next)}catch{}window.dispatchEvent(new Event("caresync-theme"))}
 return <button type="button" aria-label={mode==="dark"?"Switch to light mode":"Switch to dark mode"} title={mode==="dark"?"Light mode":"Dark mode"} className="shrink-0 rounded-full border border-border p-2" onClick={toggle}>{mode==="dark"?<Sun size={20}/>:<Moon size={20}/>}</button>
}
