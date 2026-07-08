import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(req: Request) {
  try {

    const { searchParams } = new URL(req.url);

    const search = searchParams.get("search") || "";
    const page = Number(searchParams.get("page") || 1);
    const limit = Number(searchParams.get("limit") || 10);

    const tanggalAwal = searchParams.get("tanggalAwal") || "";
    const tanggalAkhir = searchParams.get("tanggalAkhir") || "";
    const kategori = searchParams.get("kategori") || "";
    const jenis = searchParams.get("jenis") || "";

    const offset = (page - 1) * limit;

    // Total Data
    const total = await pool.query(
      `
      SELECT COUNT(*) total
      FROM (

          SELECT
              km.id,
              km.tanggal,
              km.sumber nama,
              km.jumlah,
              km.keterangan,
              km.kategori_id,
              km.created_at,
              'Masuk' jenis,
              k.nama_kategori kategori
          FROM kas_masuk km
          JOIN kategori_masuk k
          ON km.kategori_id=k.id

          UNION ALL

          SELECT
              kk.id,
              kk.tanggal,
              kk.penerima nama,
              kk.jumlah,
              kk.keterangan,
              kk.kategori_id,
              kk.created_at,
              'Keluar' jenis,
              k.nama_kategori kategori
          FROM kas_keluar kk
          JOIN kategori_keluar k
          ON kk.kategori_id=k.id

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

    // Data
    const transaksi = await pool.query(
      `
      SELECT *
      FROM (

          SELECT
              km.id,
              km.tanggal,
              km.sumber nama,
              km.jumlah,
              km.keterangan,
              'Masuk' jenis,
              k.nama_kategori kategori
          FROM kas_masuk km
          JOIN kategori_masuk k
          ON km.kategori_id=k.id

          UNION ALL

          SELECT
              kk.id,
              kk.tanggal,
              kk.penerima nama,
              kk.jumlah,
              kk.keterangan,
              'Keluar' jenis,
              k.nama_kategori kategori
          FROM kas_keluar kk
          JOIN kategori_keluar k
          ON kk.kategori_id=k.id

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

        LIMIT $7
        OFFSET $8
      `,
      [
        search,
        `%${search}%`,
        tanggalAwal,
        tanggalAkhir,
        kategori,
        jenis,
        limit,
        offset
    ]
    );

    // ================= SALDO =================

    const saldo = await pool.query(`
        SELECT
            COALESCE((SELECT SUM(jumlah) FROM kas_masuk),0)
            -
            COALESCE((SELECT SUM(jumlah) FROM kas_keluar),0)
        AS saldo
    `);


    return NextResponse.json({
      success: true,
      transaksi: transaksi.rows,
      totalPage: Math.ceil(Number(total.rows[0].total) / limit),
      saldo: Number(saldo.rows[0].saldo),
    });

  } catch (err: any) {

    console.error(err);

    return NextResponse.json(
        {
            success:false,
            error: err.message
        },
        {
            status:500
        }
    );
  }
}