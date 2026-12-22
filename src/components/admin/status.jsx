export default function Status({value}) {
 const tone=value==="approved"||value==="active"||value==="verified"?"bg-teal-100 text-teal-800":value==="pending"?"bg-amber-100 text-amber-900":value==="rejected"||value==="suspended"?"bg-rose-100 text-rose-800":"bg-slate-100 text-slate-700";
 return <span className={"inline-flex rounded-full px-3 py-1 text-xs font-bold capitalize "+tone}>{value}</span>
}
