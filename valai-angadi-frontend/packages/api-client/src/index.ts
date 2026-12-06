let token: string | null = null;
export const setToken = (t: string | null) => (token = t);
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`/api${path}`, {
    ...init,
    headers: { 'Content-Type':'application/json', ...(token && { Authorization:`Bearer ${token}` }), ...init.headers },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}