"use client";

import { useEffect, useState } from "react";

export interface TikTokChoice {
  privacy: string; // empty until the user picks one: TikTok requires no default
  comment: boolean;
  duet: boolean;
  stitch: boolean;
  commercial: boolean;
  yourBrand: boolean;
  brandedContent: boolean;
  musicConsent: boolean;
}

const EMPTY: TikTokChoice = {
  privacy: "",
  comment: false,
  duet: false,
  stitch: false,
  commercial: false,
  yourBrand: false,
  brandedContent: false,
  musicConsent: false,
};

interface Creator {
  nickname: string;
  privacyOptions: string[];
  commentDisabled: boolean;
  duetDisabled: boolean;
  stitchDisabled: boolean;
  maxDurationSec: number | null;
}

const PRIVACY_LABEL: Record<string, string> = {
  PUBLIC_TO_EVERYONE: "Everyone",
  MUTUAL_FOLLOW_FRIENDS: "Friends",
  FOLLOWER_OF_CREATOR: "Followers",
  SELF_ONLY: "Only me",
};

/** What must be fixed before this TikTok post can be sent. */
export function tiktokProblems(c: TikTokChoice | undefined): string[] {
  const v = c ?? EMPTY;
  const out: string[] = [];
  if (!v.privacy) out.push("TikTok: choose who can view this video.");
  if (v.commercial && !v.yourBrand && !v.brandedContent) {
    out.push("TikTok: say whether the content promotes your own brand, a third party, or both.");
  }
  if (v.commercial && v.brandedContent && v.privacy === "SELF_ONLY") {
    out.push("TikTok: branded content can't be set to Only me.");
  }
  if (!v.musicConsent) out.push("TikTok: confirm you agree to TikTok's Music Usage Confirmation.");
  return out;
}

export function TikTokPanel({
  accountId,
  accountName,
  value,
  onChange,
}: {
  accountId: number;
  accountName: string;
  value: TikTokChoice | undefined;
  onChange: (v: TikTokChoice) => void;
}) {
  const v = value ?? EMPTY;
  const [creator, setCreator] = useState<Creator | null>(null);
  const [error, setError] = useState("");
  const set = (patch: Partial<TikTokChoice>) => onChange({ ...v, ...patch });
  const n = `tt_${accountId}_`;

  useEffect(() => {
    let live = true;
    fetch(`/api/tiktok/creator?accountId=${accountId}`)
      .then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(j.error ?? "Couldn't load your TikTok settings.");
        return j as Creator;
      })
      .then((c) => live && setCreator(c))
      .catch((e: Error) => live && setError(e.message));
    return () => {
      live = false;
    };
  }, [accountId]);

  const options = creator?.privacyOptions ?? [];
  const disabledBy = { comment: creator?.commentDisabled, duet: creator?.duetDisabled, stitch: creator?.stitchDisabled };
  const label = v.commercial
    ? v.yourBrand && v.brandedContent
      ? "Your video will be labeled \"Paid partnership\"."
      : v.brandedContent
        ? "Your video will be labeled \"Paid partnership\"."
        : v.yourBrand
          ? "Your video will be labeled \"Promotional content\"."
          : ""
    : "";

  return (
    <div className="card" style={{ margin: "8px 0 8px 24px", background: "transparent" }}>
      <p className="small" style={{ marginTop: 0 }}>
        <strong>TikTok settings</strong> · posting as <strong>{creator?.nickname || accountName}</strong>
      </p>
      {error && <p className="notice error small">{error}</p>}
      {!creator && !error && <p className="muted small">Loading your TikTok settings...</p>}
      {creator && (
        <>
          <label htmlFor={`${n}privacy`}>Who can view this video</label>
          <select id={`${n}privacy`} name={`${n}privacy`} value={v.privacy} onChange={(e) => set({ privacy: e.target.value })}>
            <option value="">Select...</option>
            {options.map((o) => (
              <option key={o} value={o} disabled={v.commercial && v.brandedContent && o === "SELF_ONLY"}>
                {PRIVACY_LABEL[o] ?? o}
              </option>
            ))}
          </select>

          <label>Allow users to</label>
          <div className="row">
            {(["comment", "duet", "stitch"] as const).map((k) => (
              <label key={k} className="row" style={{ fontWeight: 400, margin: 0 }}>
                <input
                  type="checkbox"
                  name={`${n}${k}`}
                  checked={v[k] && !disabledBy[k]}
                  disabled={!!disabledBy[k]}
                  onChange={(e) => set({ [k]: e.target.checked })}
                />
                {k === "comment" ? "Comment" : k === "duet" ? "Duet" : "Stitch"}
              </label>
            ))}
          </div>
          {(disabledBy.comment || disabledBy.duet || disabledBy.stitch) && (
            <p className="muted small">Options greyed out are turned off in your TikTok account settings.</p>
          )}

          <label className="row" style={{ fontWeight: 400 }}>
            <input
              type="checkbox"
              name={`${n}commercial`}
              checked={v.commercial}
              onChange={(e) => set({ commercial: e.target.checked, yourBrand: false, brandedContent: false })}
            />
            Disclose commercial content (this video promotes a brand, product or service)
          </label>
          {v.commercial && (
            <div style={{ marginLeft: 24 }}>
              <label className="row" style={{ fontWeight: 400 }}>
                <input type="checkbox" name={`${n}yourBrand`} checked={v.yourBrand} onChange={(e) => set({ yourBrand: e.target.checked })} />
                Your brand: you are promoting yourself or your own business
              </label>
              <label className="row" style={{ fontWeight: 400 }}>
                <input
                  type="checkbox"
                  name={`${n}brandedContent`}
                  checked={v.brandedContent}
                  onChange={(e) => set({ brandedContent: e.target.checked, privacy: e.target.checked && v.privacy === "SELF_ONLY" ? "" : v.privacy })}
                />
                Branded content: you are promoting another brand or a third party
              </label>
              {label && <p className="muted small">{label}</p>}
            </div>
          )}

          <label className="row" style={{ fontWeight: 400 }}>
            <input type="checkbox" checked={v.musicConsent} onChange={(e) => set({ musicConsent: e.target.checked })} />
            <span className="small">
              {v.commercial && v.brandedContent ? (
                <>
                  By posting, you agree to TikTok&apos;s{" "}
                  <a href="https://www.tiktok.com/legal/page/global/bc-policy/en" target="_blank" rel="noreferrer">Branded Content Policy</a>{" "}
                  and{" "}
                  <a href="https://www.tiktok.com/legal/page/global/music-usage-confirmation/en" target="_blank" rel="noreferrer">Music Usage Confirmation</a>.
                </>
              ) : (
                <>
                  By posting, you agree to TikTok&apos;s{" "}
                  <a href="https://www.tiktok.com/legal/page/global/music-usage-confirmation/en" target="_blank" rel="noreferrer">Music Usage Confirmation</a>.
                </>
              )}
            </span>
          </label>
          {creator.maxDurationSec && <p className="muted small">Maximum video length for this account: {Math.floor(creator.maxDurationSec / 60)} min.</p>}
          <p className="muted small">Socio does not add watermarks or promotional content to your video. It is sent to TikTok as uploaded.</p>
        </>
      )}
    </div>
  );
}
