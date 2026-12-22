export async function encodeFile(file) {
  if (!file || file.size > 512 * 1024 || file.size === 0) throw new Error("Choose a file up to 512 KB.");
  const data = new Uint8Array(await file.arrayBuffer());
  let text = "";
  for (let i=0;i<data.length;i+=8192) text += String.fromCharCode(...data.subarray(i,i+8192));
  return btoa(text);
}
export function jsonOptions(method, data) {
  return { method, headers: { "Content-Type":"application/json" }, body: JSON.stringify(data) };
}
