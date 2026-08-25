const API_URL = import.meta.env.VITE_API_URL || "";

export async function submitEnquiry(payload) {
  const response = await fetch(`${API_URL}/api/enquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Unable to submit your enquiry.");
  }

  return data;
}
