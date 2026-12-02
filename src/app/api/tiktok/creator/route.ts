import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { accessToken } from "@/lib/accounts";
import { currentUser } from "@/lib/auth";
import { creatorInfo } from "@/platforms/tiktok";

export const dynamic = "force-dynamic";

/** The signed-in user's TikTok creator settings, for the composer: name, allowed privacy options, and locked interactions. */
export async function GET(req: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ error: "Sign in first." }, { status: 401 });
  const id = Number(new URL(req.url).searchParams.get("accountId"));
  const [acct] = await db
    .select()
    .from(schema.socialAccounts)
    .where(and(eq(schema.socialAccounts.id, id), eq(schema.socialAccounts.userId, user.uid), eq(schema.socialAccounts.platform, "tiktok")))
    .limit(1);
  if (!acct) return Response.json({ error: "TikTok account not found." }, { status: 404 });
  try {
    return Response.json(await creatorInfo(await accessToken(acct)));
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 502 });
  }
}
