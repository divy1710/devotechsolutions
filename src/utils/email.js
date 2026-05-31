export const supportEmail = "devotechsolutions@gmail.com";

export function buildMailtoUrl({ subject, body, to = supportEmail }) {
  const query = new URLSearchParams({ subject, body });
  return `mailto:${to}?${query.toString()}`;
}

export async function submitLead({ endpoint, subject, body, payload }) {
  if (endpoint) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ subject, body, ...payload }),
    });

    if (!response.ok) {
      throw new Error("Unable to submit the form right now.");
    }

    return { transport: "endpoint" };
  }

  const mailtoUrl = buildMailtoUrl({ subject, body });
  window.open(mailtoUrl, "_blank", "noopener,noreferrer");
  return { transport: "mailto" };
}
