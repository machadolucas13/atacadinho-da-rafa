import { NextResponse } from "next/server";
import { adminDb } from "@/server/firebase-admin";
import { isAdminAuthenticated } from "@/server/admin-session";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) return NextResponse.json({}, { status: 401 });
  const snapshot = await adminDb.collection("pageViews").orderBy("views", "desc").get();
  return NextResponse.json({ items: snapshot.docs.map(doc => doc.data()) }, {
    headers: { "Cache-Control": "private, no-store" },
  });
}
