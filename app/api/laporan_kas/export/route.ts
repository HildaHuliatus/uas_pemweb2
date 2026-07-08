import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(req: Request) {
  try {

    const { searchParams } = new URL(req.url);

    const search = searchParams.get("search") || "";
    const tanggalAwal = searchParams.get("tanggalAwal") || "";
    const tanggalAkhir = searchParams.get("tanggalAkhir") || "";
    const kategori = searchParams.get("kategori") || "";
    const jenis = searchParams.get("jenis") || "";

    const transaksi = await pool.query(
      `
      SELECT *
      FROM (

          SELECT
              km.id,
              km.tanggal,
              km.sumber AS nama,
              km.jumlah,
              km.keterangan,
              'Masuk' AS jenis,
              k.nama_kategori AS kategori
          FROM kas_masuk km
          JOIN kategori_masuk k
            ON km.kategori_id = k.id

          UNION ALL

          SELECT
              kk.id,
              kk.tanggal,
              kk.penerima AS nama,
              kk.jumlah,
              kk.keterangan,
              'Keluar' AS jenis,
              k.nama_kategori AS kategori
          FROM kas_keluar kk
          JOIN kategori_keluar k
            ON kk.kategori_id = k.id

      ) t

      WHERE
      (
          $1 = ''
          OR LOWER(nama) LIKE LOWER($2)
          OR LOWER(keterangan) LIKE LOWER($2)
          OR LOWER(kategori) LIKE LOWER($2)
          OR CAST(jumlah AS TEXT) LIKE $2
      )
      AND
      (
          $3 = ''
          OR tanggal >= CAST($3 AS DATE)
      )
      AND
      (
          $4 = ''
          OR tanggal <= CAST($4 AS DATE)
      )
      AND
      (
          $5 = ''
          OR kategori = $5
      )
      AND
      (
          $6 = ''
          OR jenis = $6
      )

      ORDER BY tanggal DESC
      `,
      [
        search,
        `%${search}%`,
        tanggalAwal,
        tanggalAkhir,
        kategori,
        jenis,
      ]
    );

    return NextResponse.json({
      success: true,
      data: transaksi.rows,
    });

  } catch (err: any) {

    console.error(err);

    return NextResponse.json(
      {
        success: false,
        error: err.message,
      },
      {
        status: 500,
      }
    );
  }
}