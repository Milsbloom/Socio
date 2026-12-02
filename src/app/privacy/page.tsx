import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL } from "@/lib/legal";
import { Contact } from "../legal-contact";

export const metadata: Metadata = { title: "Privacy Policy · Socio" };
export const dynamic = "force-dynamic";

export default function PrivacyPage() {
  const { product, operator } = LEGAL;
  return (
    <article className="legal">
      <h1>Privacy Policy</h1>
      <p className="muted">Last updated {LEGAL.updated}</p>

      <p>
        {product} is a tool, operated by {operator} (&quot;we&quot;), that lets you write a post once and publish it to the
        social media accounts you connect: Instagram, Facebook Pages, TikTok, YouTube, LinkedIn and X. This policy explains
        what information {product} handles, why, and the choices you have.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Your Socio account:</strong> your email address and a securely hashed password. We never store your password
          in readable form.
        </li>
        <li>
          <strong>Connected social accounts:</strong> when you connect an account, the platform gives {product} an access token
          and basic profile details such as the account ID, display name or Page name. For TikTok this is your open ID and
          display name; for YouTube, your channel ID and title. Tokens are encrypted before they are stored.
        </li>
        <li>
          <strong>Content you create:</strong> captions, images and videos you upload or point us to, scheduled times, and the
          results of each publish (post links, IDs and error messages).
        </li>
        <li>
          <strong>AI connections and API keys:</strong> if you connect an AI assistant such as Claude, or create an API key, we
          store the key&apos;s name, a one-way hash of the key and when it was last used.
        </li>
        <li>
          <strong>Technical data:</strong> a sign-in cookie that keeps you logged in, and server logs (such as IP address and
          request time) kept for security and troubleshooting.
        </li>
      </ul>
      <p>
        {product} does not read your followers, messages, comments or analytics, and does not access other content in your
        social accounts. It only uses the permissions needed to publish the posts you ask it to publish and to check whether
        they went live.
      </p>

      <h2>How we use information</h2>
      <ul>
        <li>To publish and schedule your posts on the accounts you choose, and to show you whether each one succeeded.</li>
        <li>To keep your connections working, by refreshing access tokens before they expire.</li>
        <li>To secure the service, prevent abuse and fix problems.</li>
      </ul>
      <p>We do not sell your information, use it for advertising, or use your content to train AI models.</p>

      <h2>Who we share it with</h2>
      <ul>
        <li>
          <strong>The platforms you post to.</strong> When you publish, your content is sent to that platform (Meta, TikTok,
          Google/YouTube, LinkedIn or X), where its own terms and privacy policy apply.
        </li>
        <li>
          <strong>Our hosting provider,</strong> which stores the service&apos;s data on our behalf.
        </li>
        <li>
          <strong>AI tools you connect yourself.</strong> An assistant you authorize can see your connected account names and
          your posts, and create drafts. You can revoke its access at any time on the AI &amp; API page.
        </li>
        <li>When required by law, or to protect the rights and safety of users or the service.</li>
      </ul>

      <h2>YouTube and Google</h2>
      <p>
        {product} uses YouTube API Services to upload videos you choose to your channel. By connecting YouTube you agree to
        the <a href="https://www.youtube.com/t/terms">YouTube Terms of Service</a>, and Google&apos;s handling of your data is
        covered by the <a href="https://policies.google.com/privacy">Google Privacy Policy</a>. You can remove {product}&apos;s
        access at any time from your{" "}
        <a href="https://myaccount.google.com/connections">Google account connections page</a>.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Connected-account tokens are kept until you disconnect the account or delete your {product} account. Posts, uploaded
        media and publish results are kept so you can see your history, until you delete them or your account. Server logs are
        kept for a limited period for security.
      </p>

      <h2>Your choices and rights</h2>
      <ul>
        <li>
          <strong>Disconnect an account</strong> on the Accounts page. This deletes its stored tokens immediately. You can also
          remove {product}&apos;s access from the platform&apos;s own settings.
        </li>
        <li>
          <strong>Revoke AI access or API keys</strong> on the AI &amp; API page.
        </li>
        <li>
          <strong>Ask for a copy, correction or deletion</strong> of your data by contacting us at <Contact />. We will delete
          your account, connected-account tokens, posts and uploaded media, and confirm when it is done.
        </li>
      </ul>
      <p>
        Depending on where you live, you may have further rights under laws such as the GDPR or CCPA, including the right to
        object to processing or to complain to a data protection authority.
      </p>

      <h2>Security</h2>
      <p>
        Access tokens are encrypted, passwords and API keys are stored only as one-way hashes, and all traffic uses HTTPS. No
        system is perfectly secure, but we work to protect your information and will notify you of a breach where the law
        requires.
      </p>

      <h2>Children</h2>
      <p>{product} is not intended for anyone under 18, and we do not knowingly collect information from children.</p>

      <h2>Changes</h2>
      <p>If we change this policy we will update the date above, and tell you about significant changes inside {product}.</p>

      <h2>Contact</h2>
      <p>
        Questions about privacy: <Contact />.
      </p>
      <p className="muted small">
        See also our <Link href="/terms">Terms of Service</Link>.
      </p>
    </article>
  );
}
