export async function fetchJWTToken({ url, usernameOrEmail, password }) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usernameOrEmail, password }),
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch token (${res.status}): ${res.statusText}`);
  }

  const json = await res.json();
  return json.accessToken;
}
