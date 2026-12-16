import { getClientAuth } from "../firebase/client";

export default async function fetchRevalidate(collection:string): Promise<void> {
  try {
    const token = await getClientAuth().currentUser?.getIdToken();
    if (!token) return;
    await fetch("/api/revalidate", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ collection: collection }),
    });
  } catch {
    // Non-fatal
  }
}