export const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

export async function api(path, options = {}) {
  const response = await fetch(apiUrl + path, {
    credentials: "include",
    cache: "no-store",
    ...options,
  });
  const body = await response.json();
  if (!response.ok) throw Object.assign(new Error(body.message || "Request failed"), { status: response.status });
  return body;
}
