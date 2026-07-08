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
} from "lucide-react";

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
      }),
    });

    const data = await response.json();

    if (data.success) {

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      // await successAlert(
      //   "Login Berhasil",
      //   `Selamat datang, ${data.user.nama}!`
      // );

      router.push("/dashboard");

    } else {

      await errorAlert(
        "Login Gagal",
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

      <div className="w-full max-w-5xl h-[620px] bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-2">

        {/* LEFT */}
        <div className="bg-gradient-to-br from-green-800 to-green-700 flex flex-col justify-center items-center text-center text-white px-10">

          <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-lg">
            <GraduationCap size={45} className="text-green-700" />
          </div>

          <h1 className="text-4xl font-bold mt-8">
            RA Hikmatul
          </h1>

          <h1 className="text-4xl font-bold">
            Muqqoronah
          </h1>

          <p className="text-2xl text-green-200 mt-4">
            Financial System
          </p>

          <div className="w-24 h-1 bg-green-300 rounded-full mt-6"></div>

          <p className="mt-8 text-base leading-7 text-green-100 max-w-sm">
            Sistem informasi keuangan yang membantu
            mengelola pemasukan, pengeluaran, serta laporan keuangan secara efektif.
          </p>

        </div>

        {/* RIGHT */}
        <div className="px-14 py-12 flex flex-col justify-center">

          <h2 className="text-4xl font-bold text-gray-800">
            Selamat Datang!
          </h2>

          <p className="text-gray-500 mt-3 mb-10">
            Silakan login untuk melanjutkan ke sistem
          </p>

          {/* Username */}
          <label className="text-gray-700 font-medium mb-2">
            Username
          </label>

          <div className="flex items-center border rounded-xl h-14 px-4 mb-6">

            <User size={20} className="text-green-700" />

            <input
              type="text"
              placeholder="Masukkan username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="ml-3 w-full outline-none text-base"
            />

          </div>

          {/* Password */}
          <label className="text-gray-700 font-medium mb-2">
            Password
          </label>

          <div className="flex items-center border rounded-xl h-14 px-4">

            <Lock size={20} className="text-green-700" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="ml-3 w-full outline-none text-base"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff size={20} className="text-gray-500" />
              ) : (
                <Eye size={20} className="text-gray-500" />
              )}
            </button>

          </div>

          {/* Lupa Password */}
          <div className="flex justify-end items-center mt-6 text-sm">

            <button
              type="button"
              className="text-green-700 hover:underline cursor-pointer"
            >
              Lupa password?
            </button>

          </div>

          {/* Tombol Login */}
          <button
            onClick={handleLogin}
            className="cursor-pointer mt-8 h-14 w-full rounded-xl bg-green-700 hover:bg-green-800 text-white font-semibold transition"
          >
            Masuk
          </button>

          {/* Registrasi */}
          <div className="mt-5 text-center">

            <span className="text-gray-500">
              Belum memiliki akun?
            </span>

            <button
              type="button"
              onClick={() => router.push("/register")}
              className="ml-2 text-green-700 font-semibold hover:underline cursor-pointer"
            >
              Daftar
            </button>

          </div>

          <p className="text-center text-gray-400 text-sm mt-8">
            © 2026 RA Hikmatul Muqoronah. All rights reserved.
          </p>

        </div>

      </div>

    </div>
  );
}