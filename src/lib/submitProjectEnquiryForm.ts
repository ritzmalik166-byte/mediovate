import type { ProjectEnquiryFormPayload } from "@/config/forms";

export async function submitProjectEnquiryForm(
  payload: ProjectEnquiryFormPayload,
) {
  const response = await fetch("/api/project-enquiry", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => null)) as
    | { success?: boolean; error?: string }
    | null;

  if (!response.ok || !data?.success) {
    throw new Error(data?.error ?? "Failed to submit project enquiry form");
  }
}
