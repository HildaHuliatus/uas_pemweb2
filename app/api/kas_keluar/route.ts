import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(req: Request) {

  const { searchParams } = new URL(req.url);

  const search = searchParams.get("search") || "";
  try {
    const result = await pool.query(`
      SELECT
          kk.id,
          TO_CHAR(kk.tanggal,'YYYY-MM-DD') AS tanggal,
          kk.kategori_id,
          kk.penerima,
          kk.jumlah::numeric,
          kk.keterangan,
          k.nama_kategori
      FROM kas_keluar kk
      JOIN kategori_keluar k
      ON kk.kategori_id = k.id
      WHERE
            $1 = ''
        OR LOWER(k.nama_kategori) LIKE LOWER($2)
        OR LOWER(kk.penerima) LIKE LOWER($2)
        OR LOWER(kk.keterangan) LIKE LOWER($2)
        OR CAST(kk.jumlah AS TEXT) LIKE $2
      ORDER BY kk.tanggal DESC
    `,
        [
        search,
        `%${search}%`
    ]
    );

    const summary = await pool.query(`
      SELECT
      COALESCE(SUM(jumlah),0) total,
      COUNT(*) transaksi
      FROM kas_keluar
    `);

    const summary_month = await pool.query(`
      SELECT
          COALESCE(
              SUM(jumlah) FILTER(
                  WHERE DATE_TRUNC('month', tanggal)
                  = DATE_TRUNC('month', CURRENT_DATE)
              ),0
          ) total_keluar,

          COUNT(*) transaksi

      FROM kas_keluar
    `);

    const anggaran = await pool.query(`
      SELECT
    COALESCE((SELECT SUM(jumlah) FROM kas_masuk), 0) AS total_masuk,
    COALESCE((SELECT SUM(jumlah) FROM kas_keluar), 0) AS total_keluar,
    COALESCE((SELECT SUM(jumlah) FROM kas_masuk), 0)
    -
    COALESCE((SELECT SUM(jumlah) FROM kas_keluar), 0) AS sisa_anggaran;
    `);

    return NextResponse.json({
      success: true,
      transaksi: result.rows,
      summary: {
        totalKeluar: Number(summary.rows[0].total),
        total_bulan: Number(summary_month.rows[0].total_keluar),
        transaksi: Number(summary.rows[0].transaksi),
        anggaran: Number(anggaran.rows[0].sisa_anggaran),
      },
    });
  } catch (err) {
    console.log(err);

    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {

    try {

        const body = await req.json();

        await pool.query(`
            INSERT INTO kas_keluar
            (
                tanggal,
                kategori_id,
                penerima,
                jumlah,
                keterangan,
                created_by
            )
            VALUES($1,$2,$3,$4,$5,$6)
        `,
        [
            body.tanggal,
            body.kategori_id,
            body.penerima,
            body.jumlah,
            body.keterangan,
            1
        ]);

        return NextResponse.json({
            success:true
        });

    } catch(err){

        console.log(err);

        return NextResponse.json(
            {success:false},
            {status:500}
        );

    }

}

export async function PUT(req: Request) {

    try {

        const body = await req.json();

        await pool.query(`
            UPDATE kas_keluar
            SET
                tanggal=$1,
                kategori_id=$2,
                penerima=$3,
                jumlah=$4,
                keterangan=$5
            WHERE id=$6
        `,
        [
            body.tanggal,
            body.kategori_id,
            body.penerima,
            body.jumlah,
            body.keterangan,
            body.id
        ]);

        return NextResponse.json({
            success:true
        });

    } catch(err){

        console.log(err);

        return NextResponse.json(
            {success:false},
            {status:500}
        );

    }

}

export async function DELETE(req: Request){

    try{

        const {id}=await req.json();

        await pool.query(
            "DELETE FROM kas_keluar WHERE id=$1",
            [id]
        );

        return NextResponse.json({
            success:true
        });

    }catch(err){

        console.log(err);

        return NextResponse.json(
            {success:false},
            {status:500}
        );

    }

}