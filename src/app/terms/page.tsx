import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL } from "@/lib/legal";
import { Contact } from "../legal-contact";

export const metadata: Metadata = { title: "Terms of Service · Socio" };
export const dynamic = "force-dynamic";

export default function TermsPage() {
  const { product, operator } = LEGAL;
  return (
    <article className="legal">
      <h1>Terms of Service</h1>
      <p className="muted">Last updated {LEGAL.updated}</p>

      <p>
        These terms govern your use of {product}, operated by {operator} (&quot;we&quot;). By creating an account or using{" "}
        {product}, you agree to them. If you use {product} for a business, you agree on its behalf.
      </p>

      <h2>1. What Socio does</h2>
      <p>
        {product} lets you compose posts and publish or schedule them to social media accounts you connect, including
        Instagram, Facebook Pages, TikTok, YouTube, LinkedIn and X, either from the app or through AI assistants and the API
        you authorize.
      </p>

      <h2>2. Your account</h2>
      <p>
        You must be at least 18 and give accurate information. Keep your password and API keys secure; you are responsible for
        activity under your account, including actions taken by AI tools or API keys you connect.
      </p>

      <h2>3. Connected platforms</h2>
      <p>
        When you connect a social account you authorize {product} to publish on your behalf. You must follow each
        platform&apos;s own rules, including the{" "}
        <a href="https://www.tiktok.com/legal/terms-of-service">TikTok Terms of Service</a>,{" "}
        <a href="https://www.youtube.com/t/terms">YouTube Terms of Service</a>,{" "}
        <a href="https://www.facebook.com/terms">Meta Terms</a>,{" "}
        <a href="https://www.linkedin.com/legal/user-agreement">LinkedIn User Agreement</a> and{" "}
        <a href="https://x.com/en/tos">X Terms of Service</a>. Platforms can change or limit their features, privacy options
        or access at any time, and some may restrict how posts appear (for example, as private until an app is reviewed).
        We are not responsible for those platforms or their decisions.
      </p>

      <h2>4. Your content</h2>
      <p>
        You keep ownership of everything you post. You give us permission to store, process and transmit your content only
        as needed to run {product} and publish it where you direct. You confirm you have the rights to the content you
        publish and that it does not break the law or anyone else&apos;s rights.
      </p>

      <h2>5. Acceptable use</h2>
      <p>You agree not to use {product} to:</p>
      <ul>
        <li>post spam, or content that is illegal, deceptive, hateful, harassing or that infringes others&apos; rights;</li>
        <li>impersonate others, or post to accounts you are not authorized to manage;</li>
        <li>get around platform limits, or attack, overload or reverse-engineer the service.</li>
      </ul>
      <p>We may suspend or remove accounts that break these rules.</p>

      <h2>6. AI assistants and automation</h2>
      <p>
        If you connect an AI assistant, it acts on your instructions and within the permissions you grant. Review what it
        drafts before publishing. You are responsible for content published through your account, including AI-assisted
        content.
      </p>

      <h2>7. Fees</h2>
      <p>
        {product} is currently offered free of charge during testing. If we introduce paid plans, we will tell you the price
        in advance and you can choose whether to continue.
      </p>

      <h2>8. Availability and changes</h2>
      <p>
        We work to keep {product} reliable, but it is provided &quot;as is&quot; and &quot;as available&quot;. Posts can fail
        or be delayed because of platform outages, expired connections or content rules; {product} shows you the result of
        each publish. We may change or discontinue features, and will give notice of significant changes where we can.
      </p>

      <h2>9. Limitation of liability</h2>
      <p>
        To the fullest extent the law allows, we are not liable for indirect or consequential losses, lost profits, or
        problems caused by third-party platforms, and our total liability for any claim is limited to the amount you paid us
        in the 12 months before it arose (or USD 100 if you paid nothing). Nothing in these terms limits liability that cannot
        be limited by law.
      </p>

      <h2>10. Ending your use</h2>
      <p>
        You can stop using {product} at any time, disconnect your accounts, and ask us to delete your data as described in
        the <Link href="/privacy">Privacy Policy</Link>. We may end or suspend access if you break these terms.
      </p>

      <h2>11. Changes to these terms</h2>
      <p>
        We may update these terms. We will change the date above and, for significant changes, tell you inside {product}.
        Continuing to use {product} after a change means you accept it.
      </p>

      <h2>12. Contact</h2>
      <p>
        Questions about these terms: <Contact />.
      </p>
    </article>
  );
}
