export const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

export async function api(path, options = {}) {
  let response;
  try {
    response = await fetch(apiUrl + path, {credentials:"include",cache:"no-store",...options});
  } catch(error) {
    if(error.name==="AbortError")throw error;
    throw new Error("Cannot connect to CareSync. Check your connection and try again.");
  }
  const body = await response.json().catch(()=>null);
  if (!response.ok) throw Object.assign(new Error(body?.message || "The service is unavailable. Try again."), { status: response.status });
  if(!body)throw new Error("Unexpected response from CareSync. Try again.");
  return body;
}
