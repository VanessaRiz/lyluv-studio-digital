"use client";

import { useState } from "react";
import type { Product } from "@/lib/db";
import { formatRupiah } from "@/lib/format";

interface ProductListProps {
  products: Product[];
}

/**
 * Interactive product catalog list with real-time search filtering by name or description.
 */
export function ProductList({ products }: ProductListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = normalizedQuery
    ? products.filter((product) => {
        const matchName = product.name.toLowerCase().includes(normalizedQuery);
        const matchDescription = (product.description ?? "")
          .toLowerCase()
          .includes(normalizedQuery);
        return matchName || matchDescription;
      })
    : products;

  const countLabel = normalizedQuery
    ? `${filteredProducts.length} dari ${products.length} produk`
    : `${products.length} produk`;

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-4">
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
        <span className="inline-flex shrink-0 items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-2xs tabular-nums">
          {countLabel}
        </span>
      </div>

      <div className="mb-5">
        <label htmlFor="product-search" className="sr-only">
          Cari produk berdasarkan nama atau deskripsi
        </label>
        <div className="relative flex items-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400"
          >
            <path
              fillRule="evenodd"
              d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
              clipRule="evenodd"
            />
          </svg>
          <input
            id="product-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Cari produk berdasarkan nama atau deskripsi..."
            className="w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pl-10 pr-20 text-sm text-slate-900 shadow-2xs placeholder:text-slate-400 transition focus:border-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-600/15"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 cursor-pointer rounded-lg px-2 py-1 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-10 text-center">
          <p className="text-sm font-medium text-slate-700">
            Belum ada produk di katalog.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Gunakan formulir di sebelah kiri untuk menambahkan produk pertama.
          </p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-10 text-center">
          <p className="text-sm font-medium text-slate-700">
            Tidak ada produk yang cocok dengan pencarian &ldquo;{searchQuery}
            &rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="mt-3 inline-flex cursor-pointer items-center rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-rose-200 hover:text-rose-600"
          >
            Tampilkan semua produk
          </button>
        </div>
      ) : (
        <ul className="space-y-3.5">
          {filteredProducts.map((product) => (
            <li
              key={product.id}
              className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-rose-200 hover:shadow-sm sm:p-6"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                    Digital Asset
                  </span>
                  <h3 className="text-base font-semibold leading-snug text-slate-900 transition-colors group-hover:text-rose-600">
                    {product.name}
                  </h3>
                </div>
                <span className="inline-flex w-fit shrink-0 items-center rounded-lg bg-rose-50 px-2.5 py-1 text-sm font-semibold text-rose-600 tabular-nums">
                  {formatRupiah(product.price)}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {product.description || "Aset digital siap pakai."}
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
