"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import Swal from "sweetalert2";
import {
  LayoutDashboard,
  Wallet,
  CreditCard,
  FileText,
  CirclePlus,
  CircleHelp,
  LogOut,
  GraduationCap,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const menus = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Kas Masuk",
      href: "/kas_masuk",
      icon: Wallet,
    },
    {
      title: "Kas Keluar",
      href: "/kas_keluar",
      icon: CreditCard,
    },
    {
      title: "Laporan",
      href: "/laporan",
      icon: FileText,
    },
  ];

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Keluar dari Aplikasi?",
      text: "Anda akan keluar dari sistem.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#15803d",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Ya, Keluar",
      cancelButtonText: "Batal",
    });

    if (!result.isConfirmed) return;

    localStorage.clear();
    sessionStorage.clear();

    router.replace("/");
    router.refresh();
  };

  return (
    <aside className="w-72 h-screen bg-white px-6 py-6 flex flex-col justify-between">

      <div>

        {/* Logo */}

        <div className="flex items-center gap-3 mb-12">

          <div className="w-14 h-14 rounded-xl bg-green-700 flex items-center justify-center text-white">

            <GraduationCap size={28} />

          </div>

          <div>

            <h1 className="font-bold text-2xl text-green-700 leading-7">
              RA Hikmatul
            </h1>

            <h1 className="font-bold text-2xl text-green-700 leading-7">
              Muqqoronah
            </h1>

            <p className="text-gray-500 mt-1">
              Financial System
            </p>

          </div>

        </div>

        {/* Menu */}

        <nav className="space-y-2">

          {menus.map((menu) => {

            const Icon = menu.icon;

            const active = pathname === menu.href;

            return (

              <Link
                key={menu.title}
                href={menu.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all
                ${
                  active
                    ? "bg-green-700 text-white"
                    : "text-gray-700 hover:bg-green-50"
                }`}
              >

                <Icon size={20} />

                {menu.title}

              </Link>

            );
          })}
        </nav>

      </div>

      <div>

        {/* <button className="w-full bg-green-700 hover:bg-green-800 text-white rounded-xl py-4 flex justify-center items-center gap-2">

          <CirclePlus size={20} />

          New Transaction

        </button> */}

        <div className="mt-10 space-y-5 text-gray-500">


          <button
              onClick={handleLogout}
              className="cursor-pointer flex items-center gap-3 hover:text-red-600 transition"
          >
              <LogOut size={18} />
              Keluar
          </button>

        </div>

      </div>

    </aside>
  );
}