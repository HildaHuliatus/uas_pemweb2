import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    const {
      nama,
      username,
      password,
      role,
    } = await req.json();

    if (!nama || !username || !password) {
      return NextResponse.json({
        success: false,
        message: "Semua data wajib diisi.",
      });
    }

    // cek username
    const cek = await pool.query(
      "SELECT id FROM users WHERE username=$1",
      [username]
    );

    if (cek.rowCount! > 0) {
      return NextResponse.json({
        success: false,
        message: "Username sudah digunakan.",
      });
    }

    // hash password
    const hash = await bcrypt.hash(password, 10);

    await pool.query(
      `
      INSERT INTO users
      (
        nama,
        username,
        password,
        role,
        created_at
      )
      VALUES
      (
        $1,
        $2,
        $3,
        $4,
        NOW()
      )
      `,
      [
        nama,
        username,
        hash,
        role || "Admin",
      ]
    );

    return NextResponse.json({
      success: true,
      message: "Registrasi berhasil.",
    });

  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      {
        status: 500,
      }
    );
  }
}