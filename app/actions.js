"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSql, ensureTable } from "@/lib/db";

export async function addProduct(formData) {
  const name = String(formData.get("name") || "").trim();
  const price = Number(formData.get("price"));
  const description = String(formData.get("description") || "").trim();

  if (!name || name.length > 80) {
    redirect("/?error=Nama produk wajib diisi (maksimal 80 karakter).");
  }
  if (!Number.isInteger(price) || price < 0 || price > 10000000) {
    redirect("/?error=Harga harus berupa angka bulat rupiah, tanpa titik.");
  }
  if (description.length > 200) {
    redirect("/?error=Deskripsi maksimal 200 karakter.");
  }

  const sql = getSql();
  await ensureTable(sql);
  await sql`
    INSERT INTO products (name, price, description)
    VALUES (${name}, ${price}, ${description})
  `;

  revalidatePath("/");
  redirect("/?ok=1");
}
