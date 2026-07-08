"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { successAlert, errorAlert } from "@/lib/alert";
import {
  GraduationCap,
  User,
  Lock,
  Eye,
  EyeOff,
  Shield,
} from "lucide-react";

export default function Register() {
  const router = useRouter();

  const [nama, setNama] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Admin");

  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async () => {
    try {
      if (!nama || !username || !password || !role) {
        await errorAlert(
          "Data Belum Lengkap",
          "Silakan lengkapi seluruh data."
        );
        return;
      }

      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nama,
          username,
          password,
          role,
        }),
      });

      const data = await response.json();

      if (data.success) {
        await successAlert(
          "Registrasi Berhasil",
          "Akun berhasil dibuat."
        );

        router.push("/");
      } else {
        await errorAlert(
          "Registrasi Gagal",
          data.message
        );
      }
    } catch (error) {
      console.error(error);

      await errorAlert(
        "Terjadi Kesalahan",
        "Gagal terhubung ke server."
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-2">

        {/* LEFT */}

        <div className="bg-gradient-to-br from-green-800 to-green-700 flex flex-col justify-center items-center text-center text-white px-10">

          <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-lg">

            <GraduationCap
              size={45}
              className="text-green-700"
            />

          </div>

          <h1 className="text-4xl font-bold mt-8">
            RA Hikmatul
          </h1>

          <h1 className="text-4xl font-bold">
            Muqoronah
          </h1>

          <p className="text-2xl text-green-200 mt-4">
            Financial System
          </p>

          <div className="w-24 h-1 bg-green-300 rounded-full mt-6"></div>

          <p className="mt-8 text-base leading-7 text-green-100 max-w-sm">
            Daftarkan akun baru untuk dapat mengakses
            sistem pengelolaan keuangan RA Hikmatul
            Muqoronah.
          </p>

        </div>

        {/* RIGHT */}

        <div className="px-14 py-12 flex flex-col justify-center">

          <h2 className="text-4xl font-bold text-gray-800">
            Registrasi
          </h2>

          <p className="text-gray-500 mt-3 mb-8">
            Silakan isi data berikut.
          </p>

          {/* Nama */}

          <label className="text-gray-700 font-medium mb-2">
            Nama
          </label>

          <div className="flex items-center border rounded-xl h-14 px-4 mb-5">

            <User
              size={20}
              className="text-green-700"
            />

            <input
              type="text"
              placeholder="Masukkan nama"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="ml-3 w-full outline-none"
            />

          </div>

          {/* Username */}

          <label className="text-gray-700 font-medium mb-2">
            Username
          </label>

          <div className="flex items-center border rounded-xl h-14 px-4 mb-5">

            <User
              size={20}
              className="text-green-700"
            />

            <input
              type="text"
              placeholder="Masukkan username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="ml-3 w-full outline-none"
            />

          </div>

          {/* Password */}

          <label className="text-gray-700 font-medium mb-2">
            Password
          </label>

          <div className="flex items-center border rounded-xl h-14 px-4 mb-5">

            <Lock
              size={20}
              className="text-green-700"
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="ml-3 w-full outline-none"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="cursor-pointer"
            >
              {showPassword ? (
                <EyeOff
                  size={20}
                  className="text-gray-500"
                />
              ) : (
                <Eye
                  size={20}
                  className="text-gray-500"
                />
              )}
            </button>

          </div>

          

          {/* Button */}

          <button
            onClick={handleRegister}
            className="cursor-pointer h-14 w-full rounded-xl bg-green-700 hover:bg-green-800 text-white font-semibold transition"
          >
            Daftar
          </button>

          <button
            onClick={() => router.push("/")}
            className="cursor-pointer mt-4 text-green-700 hover:underline"
          >
            Sudah punya akun? Masuk
          </button>

          <p className="text-center text-gray-400 text-sm mt-8">
            © 2026 RA Hikmatul Muqoronah.
            All rights reserved.
          </p>

        </div>

      </div>

    </div>
  );
}