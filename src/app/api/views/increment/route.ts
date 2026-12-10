import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/server/firebase-admin";
import { getPinBySlug } from "@/lib/pins";
import { getArtigoBySlug } from "@/lib/artigos";
import { getProdutoBySlug } from "@/lib/produtos";

export const dynamic = "force-dynamic";

function identify(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const slug = q.get("slug") ?? "";
  const tipo = q.get("tipo");
  const locale = q.get("locale");
  if (!slug || slug.length > 250 || /[/\x00-\x1f]/.test(slug)) return null;
  if (locale !== "pt" && locale !== "en") return null;
  if (tipo !== "pin" && tipo !== "artigo" && tipo !== "produto") return null;
  return { slug, locale, tipo, id: [locale, tipo, slug].join("_") };
}

export async function GET(request: NextRequest) {
  const item = identify(request);
  if (!item) return NextResponse.json({}, { status: 400 });
  const doc = await adminDb.collection("pageViews").doc(item.id).get();
  return NextResponse.json({ views: doc.get("views") ?? 0 });
}

export async function POST(request: NextRequest) {
  const item = identify(request);
  if (!item) return NextResponse.json({}, { status: 400 });
  const { tipo, locale, slug } = item;
  let titulo;
  if (tipo === "pin") titulo = (await getPinBySlug(slug, locale))?.titulo;
  if (tipo === "artigo") titulo = (await getArtigoBySlug(slug, locale))?.titulo;
  if (tipo === "produto" && locale === "pt") titulo = (await getProdutoBySlug(slug))?.nome;
  if (!titulo) return NextResponse.json({}, { status: 404 });
  const ref = adminDb.collection("pageViews").doc(item.id);
  await ref.set({ tipo, locale, slug, titulo, views: FieldValue.increment(1) }, { merge: true });
  return new Response(null, { status: 204 });
}
