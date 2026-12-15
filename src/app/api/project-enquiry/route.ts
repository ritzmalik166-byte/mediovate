import {
  GOOGLE_SHEET_PROJECT_ENQUIRY_URL,
  type ProjectEnquiryFormPayload,
} from "@/config/forms";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isValidPhone(value: string) {
  if (!/^\+?[\d\s().-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export async function POST(request: Request) {
  let payload: ProjectEnquiryFormPayload;

  try {
    payload = (await request.json()) as ProjectEnquiryFormPayload;
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { name, email, contact, company, services, budget, message } = payload;
  const selectedServices = Array.isArray(services)
    ? services
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof contact !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !contact.trim() ||
    !message.trim() ||
    selectedServices.length === 0
  ) {
    return Response.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!EMAIL_PATTERN.test(email.trim())) {
    return Response.json({ error: "Invalid email address" }, { status: 400 });
  }

  if (!isValidPhone(contact.trim())) {
    return Response.json({ error: "Invalid phone number" }, { status: 400 });
  }

  if (!GOOGLE_SHEET_PROJECT_ENQUIRY_URL) {
    return Response.json(
      { error: "Project enquiry endpoint is not configured" },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(GOOGLE_SHEET_PROJECT_ENQUIRY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        formType: "Project Enquiry",
        timestamp: new Date().toISOString(),
        name: name.trim(),
        email: email.trim(),
        contact: contact.trim(),
        company: typeof company === "string" ? company.trim() : "",
        service: selectedServices.join(", "),
        budget: typeof budget === "string" ? budget.trim() : "",
        message: message.trim(),
        ndaRequested: payload.ndaRequested === true ? "Yes" : "No",
      }),
      redirect: "follow",
    });

    const responseText = await response.text();

    if (!response.ok) {
      return Response.json(
        {
          error: "Google Sheet submission failed",
          details: responseText.slice(0, 200),
        },
        { status: 502 },
      );
    }

    return Response.json({ success: true, data: responseText });
  } catch {
    return Response.json(
      { error: "Unable to reach Google Sheet endpoint" },
      { status: 502 },
    );
  }
}
