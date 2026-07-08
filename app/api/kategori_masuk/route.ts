import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(){

    const result=await pool.query(`
        SELECT *
        FROM kategori_masuk
        ORDER BY nama_kategori
    `);

    return NextResponse.json(result.rows);

}