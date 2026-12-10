import AdminNav from "@/components/admin/AdminNav";
import AdminViewsClient from "@/components/admin/AdminViewsClient";

export default function ViewsPage() {
  return (
    <main className="min-h-screen bg-[#0a0a14]">
      <AdminNav />
      <section className="mx-auto max-w-4xl px-4 py-8"><AdminViewsClient /></section>
    </main>
  );
}
