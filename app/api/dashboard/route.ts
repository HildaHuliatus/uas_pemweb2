import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(req: Request) {
  try {

    const { searchParams } = new URL(req.url);

    const search = searchParams.get("search") || "";
    const page = Number(searchParams.get("page") || 1);
    const limit = Number(searchParams.get("limit") || 10);

    const offset = (page - 1) * limit;

    // ================= SUMMARY =================

    const masuk = await pool.query(`
      SELECT COALESCE(SUM(jumlah),0) AS total
      FROM kas_masuk
    `);

    const keluar = await pool.query(`
      SELECT COALESCE(SUM(jumlah),0) AS total
      FROM kas_keluar
    `);

    const totalMasuk = Number(masuk.rows[0].total);
    const totalKeluar = Number(keluar.rows[0].total);
    const saldo = totalMasuk - totalKeluar;

    // ================= TOTAL DATA =================

    const totalData = await pool.query(
      `
      SELECT COUNT(*) AS total
      FROM (
          SELECT sumber AS nama, keterangan
          FROM kas_masuk

          UNION ALL

          SELECT penerima AS nama, keterangan
          FROM kas_keluar
      ) t
      WHERE
          LOWER(nama) LIKE LOWER($1)
          OR LOWER(keterangan) LIKE LOWER($1)
      `,
      [`%${search}%`]
    );

    // ================= DATA =================

    const transaksi = await pool.query(
      `
      SELECT *
      FROM (
          SELECT
              tanggal,
              sumber AS nama,
              jumlah,
              keterangan,
              'Masuk' AS jenis
          FROM kas_masuk

          UNION ALL

          SELECT
              tanggal,
              penerima AS nama,
              jumlah,
              keterangan,
              'Keluar' AS jenis
          FROM kas_keluar
      ) t
      WHERE
          LOWER(nama) LIKE LOWER($1)
          OR LOWER(keterangan) LIKE LOWER($1)
          OR CAST(jumlah AS TEXT) LIKE $1
      ORDER BY tanggal DESC
      LIMIT $2
      OFFSET $3
      `,
      [
        `%${search}%`,
        limit,
        offset,
      ]
    );

    const totalPage = Math.ceil(
      Number(totalData.rows[0].total) / limit
    );

    return NextResponse.json({
      success: true,
      summary: {
        saldo,
        totalMasuk,
        totalKeluar,
      },
      transaksi: transaksi.rows,
      currentPage: page,
      totalPage,
    });

  } catch (err) {

    console.log(err);

    return NextResponse.json(
      { success: false },
      { status: 500 }
    );

  }
}