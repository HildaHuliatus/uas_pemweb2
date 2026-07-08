import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(req: Request) {

  const { searchParams } = new URL(req.url);

  const search = searchParams.get("search") || "";
  try {

    const result = await pool.query(`
      SELECT
          km.id,
          TO_CHAR(km.tanggal, 'YYYY-MM-DD') AS tanggal,
          km.kategori_id,
          km.sumber,
          km.jumlah,
          km.keterangan,
          k.nama_kategori
      FROM kas_masuk km
      JOIN kategori_masuk k
      ON km.kategori_id = k.id
      WHERE
            $1 = ''
        OR LOWER(k.nama_kategori) LIKE LOWER($2)
        OR LOWER(km.sumber) LIKE LOWER($2)
        OR LOWER(km.keterangan) LIKE LOWER($2)
        OR CAST(km.jumlah AS TEXT) LIKE $2
      ORDER BY km.tanggal DESC
    `,
        [
        search,
        `%${search}%`
    ]
    );

    const total = await pool.query(`
      SELECT
      COALESCE(SUM(jumlah),0) total,
      COUNT(*) transaksi
      FROM kas_masuk
    `);

    const total_bulan = await pool.query(`
    SELECT
        COALESCE(SUM(jumlah), 0) AS total,
        COUNT(*) AS transaksi
    FROM kas_masuk
    WHERE EXTRACT(MONTH FROM tanggal) = EXTRACT(MONTH FROM CURRENT_DATE)
        AND EXTRACT(YEAR FROM tanggal) = EXTRACT(YEAR FROM CURRENT_DATE)
    `);

    return NextResponse.json({
      success:true,
      transaksi:result.rows,
      summary:{
        totalMasuk:Number(total.rows[0].total),
        transaksi:Number(total.rows[0].transaksi),
        total_bulan:Number(total_bulan.rows[0].total)
      }
    });

  } catch (err) {

    console.log(err);

    return NextResponse.json(
      {success:false},
      {status:500}
    );

  }
}

export async function POST(req:Request){

    try{

        const body=await req.json();

        await pool.query(`
        INSERT INTO kas_masuk
        (
            tanggal,
            kategori_id,
            sumber,
            jumlah,
            keterangan,
            created_by
        )
        VALUES($1,$2,$3,$4,$5,$6)
        `,
        [
            body.tanggal,
            body.kategori_id,
            body.sumber,
            body.jumlah,
            body.keterangan,
            1
        ]);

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

export async function PUT(req: Request) {
  try {
    const body = await req.json();

    await pool.query(
      `
      UPDATE kas_masuk
      SET
        tanggal = $1,
        kategori_id = $2,
        sumber = $3,
        jumlah = $4,
        keterangan = $5
      WHERE id = $6
      `,
      [
        body.tanggal,
        body.kategori_id,
        body.sumber,
        body.jumlah,
        body.keterangan,
        body.id,
      ]
    );

    return NextResponse.json({
      success: true,
      message: "Data berhasil diupdate",
    });
  } catch (err) {
    console.log(err);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal update data",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();

    await pool.query(
      `
      DELETE FROM kas_masuk
      WHERE id = $1
      `,
      [id]
    );

    return NextResponse.json({
      success: true,
      message: "Data berhasil dihapus",
    });
  } catch (err) {
    console.log(err);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal menghapus data",
      },
      {
        status: 500,
      }
    );
  }
}