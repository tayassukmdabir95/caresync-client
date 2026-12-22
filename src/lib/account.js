import { api } from "./api";

export function postAccount(action, data = {}) {
  return api("/auth/" + action, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function messageFor(error) {
  return error instanceof TypeError ? "Cannot reach CareSync. Check the server and try again." : error.message;
}
