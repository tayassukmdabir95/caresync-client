export function dhakaDate(date=new Date()){
 return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"2-digit",day:"2-digit"}).format(date);
}
export function niceDate(date){return new Intl.DateTimeFormat("en-BD",{dateStyle:"medium",timeZone:"Asia/Dhaka"}).format(new Date(date+"T00:00:00+06:00"))}
export function taka(value){return "৳"+Number(value).toLocaleString("en-BD")}
export const modes={"in-person":"In person",online:"Online"};
