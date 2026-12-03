import { contact } from "@/config/site";

export function mailto(subject: string, body?: string): string {
  const params = new URLSearchParams({ subject });
  if (body) params.set("body", body);
  return `mailto:${contact.email}?${params.toString()}`;
}

export const mailtoLinks = {
  hello: mailto(
    "Hello Pacome — opportunity to discuss",
    "Hi Pacome,\n\nI came across your portfolio and would like to talk about an opportunity.\n\n",
  ),
  cvRequest: mailto(
    "CV request — Ahoussinou Pacome",
    "Hi Pacome,\n\nCould you send me a copy of your CV?\n\nThanks,\n",
  ),
  interview: mailto(
    "Interview request — Ahoussinou Pacome",
    "Hi Pacome,\n\nWe'd like to arrange an interview with you.\n\nRole:\nTeam:\nProposed times:\n\n",
  ),
};
