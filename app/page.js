import { getSql, ensureTable } from "@/lib/db";
import { addProduct } from "./actions";
import SubmitButton from "./submit-button";
import { KEDAI, NAMA_MAHASISWA, NIM } from "@/lib/config";

export const dynamic = "force-dynamic";

const rupiah = (n) => "Rp" + Number(n).toLocaleString("id-ID");

async function getProducts() {
  try {
    const sql = getSql();
    await ensureTable(sql);
    const rows = await sql`
      SELECT id, name, price, description
      FROM products
      ORDER BY created_at DESC, id DESC
    `;
    return { rows, dbError: false };
  } catch (e) {
    return { rows: [], dbError: true };
  }
}

export default async function Home({ searchParams }) {
  const params = await searchParams;
  const { rows, dbError } = await getProducts();

  return (
    <div className="page">
      <header className="masthead">
        <p className="est">Berdiri sejak 1998</p>
        <h1>{KEDAI.nama}</h1>
        <p className="tagline">{KEDAI.tagline}</p>
      </header>

      <main className="layout">
        <section className="board" aria-labelledby="daftar">
          <div className="board-head">
            <h2 id="daftar">Daftar menu</h2>
            <span>{rows.length} produk</span>
          </div>

          {dbError && (
            <p className="notice error" role="alert">
              Database belum terhubung. Periksa environment variable
              DATABASE_URL di dashboard Vercel.
            </p>
          )}

          {!dbError && rows.length === 0 && (
            <p className="empty">
              Belum ada produk. Tambahkan menu pertama lewat formulir.
            </p>
          )}

          <ul className="menu">
            {rows.map((p) => (
              <li key={p.id}>
                <div className="line">
                  <span className="item">{p.name}</span>
                  <span className="leader" aria-hidden="true" />
                  <span className="price">{rupiah(p.price)}</span>
                </div>
                {p.description && <p className="desc">{p.description}</p>}
              </li>
            ))}
          </ul>
        </section>

        <section className="card" aria-labelledby="tambah">
          <h2 id="tambah">Tambah produk</h2>
          <p className="hint">Data disimpan ke database Postgres.</p>

          {params?.error && (
            <p className="notice error" role="alert">
              {params.error}
            </p>
          )}
          {params?.ok && (
            <p className="notice ok" role="status">
              Produk berhasil disimpan.
            </p>
          )}

          <form action={addProduct}>
            <label htmlFor="name">Nama produk</label>
            <input
              id="name"
              name="name"
              type="text"
              required
              maxLength={80}
              placeholder="Contoh: Kopi Tubruk"
            />

            <label htmlFor="price">Harga (Rp)</label>
            <input
              id="price"
              name="price"
              type="number"
              required
              min={0}
              step={1}
              inputMode="numeric"
              placeholder="15000"
            />

            <label htmlFor="description">Deskripsi</label>
            <textarea
              id="description"
              name="description"
              rows={3}
              maxLength={200}
              placeholder="Keterangan singkat produk"
            />

            <SubmitButton />
          </form>
        </section>
      </main>

      <footer className="footer">
        <span>
          Dibuat oleh {NAMA_MAHASISWA}, NIM {NIM}
        </span>
        <span>Tugas Cloud Computing, di-deploy di Vercel</span>
      </footer>
    </div>
  );
}
