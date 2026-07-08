"use client";

import { useEffect, useState } from "react";
import Header from "./Header";
import {
  Wallet,
  TrendingUp,
  CreditCard,
} from "lucide-react";

interface Summary {
  saldo: number;
  totalMasuk: number;
  totalKeluar: number;
}

interface Transaksi {
  tanggal: string;
  nama: string;
  jumlah: number;
  keterangan: string;
  jenis: string;
}

export default function Dashboard() {
  const [summary, setSummary] = useState<Summary>({
    saldo: 0,
    totalMasuk: 0,
    totalKeluar: 0,
  });

  const [transaksi, setTransaksi] = useState<Transaksi[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const limit = 10;

  useEffect(() => {
    loadDashboard();
  }, [search, page]);

  const loadDashboard = async () => {
    try {

      const res = await fetch(
        `/api/dashboard?search=${search}&page=${page}&limit=${limit}`
      );

      const data = await res.json();

      if (data.success) {
        setSummary(data.summary);
        setTransaksi(data.transaksi);
        setTotalPage(data.totalPage);
      }

    } catch (err) {
      console.log(err);
    }
  };

  const rupiah = (angka: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(angka);

  return (
    <>
      <Header title="Dashboard" />

      <div className="h-[calc(100vh-80px)] overflow-y-auto bg-[#F5F7FA] p-8">

        
        {/* SUMMARY */}

        <div className="grid grid-cols-3 gap-6 mb-8">

          {/* SALDO */}

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

            <div className="h-1 bg-yellow-700"></div>

            <div className="p-6">

              <div className="flex justify-between items-start">

                <div>

                  <p className="text-gray-500 text-sm">
                    Sisa Anggaran
                  </p>

                  <h2 className="text-3xl font-bold mt-2 text-gray-800">
                    {rupiah(summary.saldo)}
                  </h2>

                </div>

                <div className="w-12 h-12 rounded-xl bg-yellow-50 flex justify-center items-center">

                  <Wallet className="text-yellow-700" size={20} />

                </div>

              </div>

            </div>

          </div>

          {/* MASUK */}

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

            <div className="h-1 bg-blue-600"></div>

            <div className="p-6">

              <div className="flex justify-between items-start">

                <div>

                  <p className="text-gray-500 text-sm">
                    Total Pemasukan
                  </p>

                  <h2 className="text-3xl font-bold mt-2 text-gray-800">
                    {rupiah(summary.totalMasuk)}
                  </h2>

                </div>

                <div className="w-12 h-12 rounded-xl bg-blue-50 flex justify-center items-center">

                  <TrendingUp className="text-blue-600" size={20} />

                </div>

              </div>

            </div>

          </div>

          {/* KELUAR */}

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

            <div className="h-1 bg-red-600"></div>

            <div className="p-6">

              <div className="flex justify-between items-start">

                <div>

                  <p className="text-gray-500 text-sm">
                    Total Pengeluaran
                  </p>

                  <h2 className="text-3xl font-bold mt-2 text-gray-800">
                    {rupiah(summary.totalKeluar)}
                  </h2>

                </div>

                <div className="w-12 h-12 rounded-xl bg-red-50 flex justify-center items-center">

                  <CreditCard className="text-red-600" size={20} />

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* TRANSAKSI */}

        <div className="bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden">

        {/* Header */}

        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 px-6 py-5 bg-gradient-to-r from-green-700 to-green-600">

            <div>

                <h2 className="text-2xl font-bold text-white">
                    Daftar Transaksi
                </h2>

                <p className="text-green-100 text-sm mt-1">
                    Daftar transaksi kas masuk dan kas keluar
                </p>

            </div>

            <div className="relative">

                <input
                    type="text"
                    placeholder="Cari transaksi..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                    className="w-72 rounded-xl border-0 bg-white py-3 pl-11 pr-4 shadow outline-none focus:ring-2 focus:ring-yellow-400"
                />

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute left-4 top-3.5 h-5 w-5 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                </svg>

            </div>

        </div>

        {/* Table */}

        <div className="overflow-x-auto">

            <table className="min-w-full">

                <thead className="bg-gray-100">

                    <tr className="text-gray-600 text-sm uppercase">

                        <th className="px-6 py-4 text-left">
                            Tanggal
                        </th>

                        <th className="px-6 py-4 text-left">
                            Nama
                        </th>

                        <th className="px-6 py-4 text-left">
                            Keterangan
                        </th>

                        <th className="px-6 py-4 text-right">
                            Jumlah
                        </th>

                        <th className="px-6 py-4 text-center">
                            Jenis
                        </th>

                    </tr>

                </thead>

                <tbody className="divide-y divide-gray-100">

                    {transaksi.length > 0 ? (

                        transaksi.map((item: any, index) => (

                            <tr
                                key={index}
                                className="hover:bg-green-50 transition duration-200"
                            >

                                <td className="px-6 py-5 text-gray-600 whitespace-nowrap">
                                    {new Date(item.tanggal).toLocaleDateString("id-ID")}
                                </td>

                                <td className="px-6 py-5 font-semibold text-gray-800">
                                    {item.nama}
                                </td>

                                <td className="px-6 py-5 text-gray-600">
                                    {item.keterangan}
                                </td>

                                <td
                                    className={`px-6 py-5 text-right font-bold ${
                                        item.jenis === "Masuk"
                                            ? "text-green-600"
                                            : "text-red-600"
                                    }`}
                                >
                                    {item.jenis === "Masuk" ? "+" : "-"}{" "}
                                    {rupiah(Number(item.jumlah))}
                                </td>

                                <td className="px-6 py-5 text-center">

                                    <span
                                        className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold ${
                                            item.jenis === "Masuk"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                        }`}
                                    >
                                        <span className="mr-1 text-base">
                                            {item.jenis === "Masuk" ? "↙" : "↗"}
                                        </span>

                                        {item.jenis}
                                    </span>

                                </td>

                            </tr>

                        ))

                    ) : (

                        <tr>

                            <td
                                colSpan={5}
                                className="py-16 text-center text-gray-400"
                            >

                                <div className="flex flex-col items-center">

                                    <div className="text-5xl mb-3">
                                        📂
                                    </div>

                                    <p className="font-medium">
                                        Belum ada transaksi
                                    </p>

                                </div>

                            </td>

                        </tr>

                    )}

                </tbody>

            </table>

        </div>

        {/* Footer */}

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-6 py-5 bg-gray-50 border-t">

            <span className="text-sm text-gray-500">
                Halaman <b>{page}</b> dari <b>{totalPage}</b>
            </span>

            <div className="flex gap-3">

                <button
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                    className="px-5 py-2 rounded-xl border border-gray-300 bg-white hover:bg-gray-100 transition disabled:opacity-40"
                >
                    ← Previous
                </button>

                <button
                    disabled={page === totalPage}
                    onClick={() => setPage(page + 1)}
                    className="px-5 py-2 rounded-xl bg-green-600 text-white hover:bg-green-700 transition disabled:opacity-40"
                >
                    Next →
                </button>

            </div>

        </div>

    </div>

      </div>
    </>
  );
}