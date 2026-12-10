"use client";

import { useActionState } from "react";
import { createProductAction, type CreateProductState } from "@/app/actions";

const initialState: CreateProductState = {
  status: "idle",
  submissionId: 0,
};

/**
 * Form to create a new digital product using Next.js Server Actions.
 */
export function AddProductForm() {
  const [state, formAction, isPending] = useActionState(
    createProductAction,
    initialState
  );

  return (
    <section
      aria-labelledby="add-product-heading"
      className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7"
    >
      <div className="mb-6">
        <h2
          id="add-product-heading"
          className="text-lg font-semibold tracking-tight text-slate-900"
        >
          Tambah produk
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Masukkan detail produk digital baru untuk ditambahkan ke katalog.
        </p>
      </div>

      <form
        key={state.submissionId}
        action={formAction}
        className="space-y-4"
      >
        <div>
          <label
            htmlFor="product-name"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Nama produk <span className="text-rose-600">*</span>
          </label>
          <input
            id="product-name"
            name="name"
            type="text"
            required
            maxLength={100}
            defaultValue={state.fields?.name ?? ""}
            placeholder="Contoh: Preset Konten Reels Kopi Lokal"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-rose-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-600/15"
          />
        </div>

        <div>
          <label
            htmlFor="product-price"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Harga dalam Rupiah <span className="text-rose-600">*</span>
          </label>
          <div className="relative flex items-center">
            <span className="pointer-events-none absolute left-3.5 text-sm font-medium text-slate-500">
              Rp
            </span>
            <input
              id="product-price"
              name="price"
              type="number"
              required
              min={0}
              step={1}
              defaultValue={state.fields?.price ?? ""}
              placeholder="35000"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-3.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 transition focus:border-rose-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-600/15"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="product-description"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Deskripsi
          </label>
          <textarea
            id="product-description"
            name="description"
            rows={3}
            defaultValue={state.fields?.description ?? ""}
            placeholder="Jelaskan isi template, format file, atau manfaat untuk UMKM..."
            className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-rose-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-600/15"
          />
        </div>

        {state.status !== "idle" && state.message && (
          <div
            role={state.status === "error" ? "alert" : "status"}
            className={
              state.status === "error"
                ? "rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700"
                : "rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-700"
            }
          >
            {state.message}
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Menyimpan produk..." : "Simpan produk"}
        </button>
      </form>
    </section>
  );
}
