"use client";

import { useEffect, useState } from "react";
import { Bell, CalendarDays, Settings } from "lucide-react";

export default function Header({
  title,
}: {
  title: string;
}) {

  const [nama, setNama] = useState("Administrator");
  const [role, setRole] = useState("Administrator");
  const [tanggal, setTanggal] = useState("");

  useEffect(() => {

    const user = localStorage.getItem("user");

    if (user) {

      const data = JSON.parse(user);

      setNama(data.nama);
      setRole(data.role);

    }

    const sekarang = new Date();

    const formatTanggal = sekarang.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    setTanggal(formatTanggal);

  }, []);

  return (
    <header className="sticky top-0 z-50 h-20 bg-[#F5F7FA] px-10 flex items-center justify-between">

      <div className="flex items-center gap-4">

        <h1 className="text-xl font-semibold text-green-700">
          {title}
        </h1>

        <span className="text-gray-300">|</span>

        <div className="flex items-center gap-2 text-gray-500">

          <CalendarDays size={18} />

          {tanggal}

        </div>

      </div>

      <div className="flex items-center gap-6">

        <Settings className="text-gray-600" size={20} />

        <div className="flex items-center gap-3">

          <div className="text-right">

            <h2 className="font-semibold text-gray-800">
              {nama}
            </h2>

            <p className="text-sm text-gray-500">
              {role}
            </p>

          </div>

          <div className="w-11 h-11 rounded-full bg-green-600 flex items-center justify-center text-white font-bold">
            {nama.charAt(0).toUpperCase()}
          </div>

        </div>

      </div>

    </header>
  );
}