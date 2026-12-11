export async function readApi(path) {
  const res = await fetch(
    (process.env.API_INTERNAL_URL || "http://127.0.0.1:8014") + "/api" + path,
    { cache: "no-store", signal: AbortSignal.timeout(8000) },
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Service unavailable");
  return res.json();
}
