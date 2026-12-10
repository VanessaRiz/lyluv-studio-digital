"use server";

import { revalidatePath } from "next/cache";
import { insertProduct } from "@/lib/db";

export interface CreateProductState {
  status: "idle" | "success" | "error";
  message?: string;
  submissionId: number;
  fields?: {
    name: string;
    price: string;
    description: string;
  };
}

const MAX_PG_INTEGER = 2147483647;

/**
 * Validates form input and saves a new digital product to Postgres.
 */
export async function createProductAction(
  prevState: CreateProductState,
  formData: FormData
): Promise<CreateProductState> {
  const rawName = String(formData.get("name") ?? "").trim();
  const rawPrice = String(formData.get("price") ?? "").trim();
  const rawDescription = String(formData.get("description") ?? "").trim();

  const nextSubmissionId = prevState.submissionId + 1;
  const preservedFields = {
    name: rawName,
    price: rawPrice,
    description: rawDescription,
  };

  if (!rawName) {
    return {
      status: "error",
      message: "Nama produk wajib diisi.",
      submissionId: nextSubmissionId,
      fields: preservedFields,
    };
  }

  if (rawName.length > 100) {
    return {
      status: "error",
      message: "Nama produk maksimal 100 karakter.",
      submissionId: nextSubmissionId,
      fields: preservedFields,
    };
  }

  const parsedPrice = Number(rawPrice);
  if (
    rawPrice === "" ||
    !Number.isFinite(parsedPrice) ||
    !Number.isInteger(parsedPrice) ||
    parsedPrice < 0 ||
    parsedPrice > MAX_PG_INTEGER
  ) {
    return {
      status: "error",
      message: "Harga harus berupa bilangan bulat dalam Rupiah (minimal 0).",
      submissionId: nextSubmissionId,
      fields: preservedFields,
    };
  }

  try {
    await insertProduct({
      name: rawName,
      price: parsedPrice,
      description: rawDescription.length > 0 ? rawDescription : null,
    });

    revalidatePath("/");

    return {
      status: "success",
      message: "Produk berhasil ditambahkan ke katalog.",
      submissionId: nextSubmissionId,
    };
  } catch (error) {
    console.error("Gagal menyimpan produk ke database:", error);
    return {
      status: "error",
      message:
        "Gagal menyimpan produk ke database. Pastikan koneksi DATABASE_URL aktif.",
      submissionId: nextSubmissionId,
      fields: preservedFields,
    };
  }
}
