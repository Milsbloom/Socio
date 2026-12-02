import { contactEmail, LEGAL } from "@/lib/legal";

export function Contact() {
  const email = contactEmail();
  return email ? (
    <a href={`mailto:${email}`}>{email}</a>
  ) : (
    <>
      the contact details on <a href={LEGAL.website}>{LEGAL.website.replace("https://", "")}</a>
    </>
  );
}
