import { AddProductForm } from "@/components/AddProductForm";
import { ProductList } from "@/components/ProductList";
import { getProducts, type Product } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let products: Product[] = [];
  let dbError: string | null = null;

  try {
    products = await getProducts();
  } catch (error) {
    console.error("Gagal memuat daftar produk:", error);
    dbError =
      error instanceof Error
        ? error.message
        : "Tidak dapat terhubung ke database Postgres.";
  }

  return (
    <div className="flex min-h-screen flex-col bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-rose-50/70 via-slate-50 to-slate-50">
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-200/80 bg-rose-50 px-3 py-1 text-[11px] font-semibold tracking-widest text-rose-600 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-600" />
            KATALOG PRODUK DIGITAL
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Lyluv Studio Digital
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600">
            Template desain Canva &amp; aset produktivitas kreatif untuk kreator
            dan UMKM.
          </p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8 sm:py-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:sticky lg:top-8 lg:col-span-5">
            <AddProductForm />
          </div>

          <section
            aria-labelledby="product-list-heading"
            className="lg:col-span-7"
          >
            {dbError ? (
              <>
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div>
                    <h2
                      id="product-list-heading"
                      className="text-lg font-semibold tracking-tight text-slate-900"
                    >
                      Daftar produk
                    </h2>
                    <p className="mt-0.5 text-sm text-slate-500">
                      Menampilkan aset digital terbaru di bagian paling atas.
                    </p>
                  </div>
                  <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-2xs tabular-nums">
                    0 produk
                  </span>
                </div>

                <div
                  role="alert"
                  className="rounded-2xl border border-rose-200 bg-white p-6 shadow-xs"
                >
                  <p className="text-sm font-semibold text-rose-600">
                    Koneksi database belum tersedia
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{dbError}</p>
                  <p className="mt-3 text-xs text-slate-500">
                    Pastikan environment variable{" "}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-800">
                      DATABASE_URL
                    </code>{" "}
                    sudah diatur pada{" "}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-800">
                      .env.local
                    </code>{" "}
                    atau pengaturan Vercel Environment Variables.
                  </p>
                </div>
              </>
            ) : (
              <ProductList products={products} />
            )}
          </section>
        </div>
      </main>

      <footer className="mt-auto border-t border-slate-200/80 bg-white/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Dibuat oleh Vanessa Riz, NIM 241011700703</p>
          <p className="font-medium text-slate-600">
            Tugas Cloud Computing, di-deploy di Vercel
          </p>
        </div>
      </footer>
    </div>
  );
}
