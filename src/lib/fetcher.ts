export async function fetcher<T>(input: RequestInfo, init?: RequestInit) {
  const res = await fetch(input, { ...init, credentials: "include" });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error?.error || error?.message || res.statusText);
  }
  return res.json() as Promise<T>;
}
