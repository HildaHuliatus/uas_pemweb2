"use client";

import Header from "./Header";
import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import {
  Calendar,
  FileText,
  FileSpreadsheet,
  Filter,
  Wallet,
  TrendingUp,
  Eye,
  ArrowDownLeft,
  ArrowUpRight,
  RotateCcw
} from "lucide-react";

interface Saldo {
  saldo: number;
}

interface Kategori {
    id: number;
    nama_kategori: string;
}

export default function LaporanKas() {

const [transaksi, setTransaksi] = useState([]);
const [page, setPage] = useState(1);
const [totalPage, setTotalPage] = useState(1);
const [search, setSearch] = useState("");

const [tanggalAwal, setTanggalAwal] = useState("");
const [tanggalAkhir, setTanggalAkhir] = useState("");
const [kategori, setKategori] = useState("");
const [jenis, setJenis] = useState("");
const [kategoriList, setKategoriList] = useState<Kategori[]>([]);
const limit = 10;


useEffect(() => {
    loadKategori();
    loadData();
}, [page, search]);

useEffect(() => {
    const timeout = setTimeout(() => {
        loadData();
    }, 300);

    return () => clearTimeout(timeout);

}, [search]);

const loadData = async () => {

    const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        search,
        tanggalAwal,
        tanggalAkhir,
        kategori,
        jenis,
    });

    const res = await fetch(`/api/laporan_kas?${params}`);

    const data = await res.json();

    if (data.success) {
        setTransaksi(data.transaksi);
        setTotalPage(data.totalPage);
        setSaldo(Number(data.saldo));
    }
};

const loadKategori = async () => {
    try {
      const res = await fetch("/api/kategori_masuk");
      const data = await res.json();

      setKategoriList(data);
    } catch (err) {
      console.log(err);
    }
  };

  const [saldo, setSaldo] = useState(0);

  const rupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(angka);
  };

  const refreshFilter = () => {

    loadData();
    setTanggalAwal("");
    setTanggalAkhir("");
    setKategori("");
    setJenis("");
    setSearch("");
    setPage(1);

    // Jika loadData tidak dipanggil otomatis oleh useEffect
    // loadData();
  };

  const exportExcel = async () => {

    const params = new URLSearchParams({
        search,
        tanggalAwal,
        tanggalAkhir,
        kategori,
        jenis,
    });

    const res = await fetch(`/api/laporan_kas/export?${params}`);
    const result = await res.json();

    if (!result.success) {
        alert("Gagal mengambil data");
        return;
    }

    const rows = result.data.map((item: any) => ({
        Tanggal: new Date(item.tanggal).toLocaleDateString("id-ID"),
        Nama: item.nama,
        Kategori: item.kategori,
        Keterangan: item.keterangan,
        Jenis: item.jenis,
        Jumlah: item.jumlah,
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Laporan Kas");

    XLSX.writeFile(workbook, "laporan_kas.xlsx");
};

const exportPDF = async () => {
    const params = new URLSearchParams({
        search,
        tanggalAwal,
        tanggalAkhir,
        kategori,
        jenis,
    });

    const res = await fetch(`/api/laporan_kas/export?${params}`);
    const result = await res.json();

    if (!result.success) {
        alert("Gagal mengambil data");
        return;
    }

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Laporan Kas", 14, 20);

    autoTable(doc, {
        startY: 30,
        head: [[
            "Tanggal",
            "Nama",
            "Kategori",
            "Keterangan",
            "Jenis",
            "Jumlah"
        ]],
        body: result.data.map((item: any) => [
            new Date(item.tanggal).toLocaleDateString("id-ID"),
            item.nama,
            item.kategori,
            item.keterangan,
            item.jenis,
            rupiah(item.jumlah)
        ])
    });

    doc.save("laporan_kas.pdf");
};

  return (
    <>
      <Header title="Laporan Kas" />

      <div className="bg-[#F5F7FA] h-[calc(100vh-80px)] overflow-y-auto p-8">

        {/* HEADER */}
        <div className="flex justify-between items-start mb-8">

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Laporan Kas
            </h1>

            <p className="text-gray-500 mt-1">
              Pantau dan kelola seluruh aliran dana RA Hikmatul Muqoronah.
            </p>
          </div>

          <div className="flex gap-3">

            <button
                onClick={exportPDF}
                className="cursor-pointer flex items-center gap-2 border border-gray-300 bg-white hover:bg-gray-50 px-4 py-2 rounded-lg text-gray-700"
            >
                <FileText size={18}/>
                Export PDF
            </button>

            <button
                onClick={exportExcel}
                className="cursor-pointer flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg"
            >
                <FileSpreadsheet size={18}/>
                Export Excel
            </button>

          </div>

        </div>

        {/* FILTER + SALDO */}

        <div className="grid grid-cols-[1fr_320px] gap-6 mb-6">

          {/* FILTER */}

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">

            <div className="flex flex-wrap items-end gap-4">

                {/* Tanggal Awal */}
                <div className="flex flex-col">

                    <label className="text-xs font-semibold text-gray-500 mb-2">
                        Dari
                    </label>

                    <input
                        type="date"
                        value={tanggalAwal}
                        onChange={(e)=>setTanggalAwal(e.target.value)}
                        className="border rounded-lg px-3 py-2 w-44 outline-none focus:ring-2 focus:ring-green-600"
                    />

                </div>

                {/* Tanggal Akhir */}

                <div className="flex flex-col">

                    <label className="text-xs font-semibold text-gray-500 mb-2">
                        Sampai
                    </label>

                    <input
                        type="date"
                        value={tanggalAkhir}
                        onChange={(e)=>setTanggalAkhir(e.target.value)}
                        className="border rounded-lg px-3 py-2 w-44 outline-none focus:ring-2 focus:ring-green-600"
                    />

                </div>

                {/* Kategori */}

                <div className="flex flex-col">

                    <label className="text-xs font-semibold text-gray-500 mb-2">
                        Kategori
                    </label>

                    <select
                        value={kategori}
                        onChange={(e) => setKategori(e.target.value)}
                        className="border rounded-lg px-3 py-2 w-48 outline-none focus:ring-2 focus:ring-green-600"
                    >
                        <option value="">Semua Kategori</option>

                        {kategoriList.map((item) => (
                            <option
                                key={item.id}
                                value={item.id}
                            >
                                {item.nama_kategori}
                            </option>
                        ))}
                    </select>

                </div>

                {/* Jenis */}

                <div className="flex flex-col">

                    <label className="text-xs font-semibold text-gray-500 mb-2">
                        Jenis
                    </label>

                    <select
                        value={jenis}
                        onChange={(e)=>setJenis(e.target.value)}
                        className="border rounded-lg px-3 py-2 w-40 outline-none focus:ring-2 focus:ring-green-600"
                    >
                        <option value="">Semua</option>
                        <option value="Masuk">Masuk</option>
                        <option value="Keluar">Keluar</option>
                    </select>

                </div>

                
                {/* Tombol */}

                <button
                    onClick={()=>{
                        setPage(1);
                        loadData();
                    }}
                    className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-lg flex items-center gap-2 font-medium"
                >
                    <Filter size={18}/>
                    Terapkan
                </button>

                <button
                      type="button"
                      onClick={refreshFilter}
                      className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-lg flex items-center gap-2 font-medium"
                    >
                      <RotateCcw size={18} />
                      Refresh
                    </button>

            </div>

        </div>

          {/* SALDO */}

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col justify-center">

            <div className="flex items-center gap-2 mb-3">

              <Wallet className="text-green-700" size={20} />

              <span className="text-xs font-semibold text-gray-500 uppercase">

                Saldo Terakhir

              </span>

            </div>

            <h2 className="text-4xl font-bold text-green-700 leading-none">

              {rupiah(saldo)}

            </h2>

            

          </div>

        </div>

                {/* ================= DATA TRANSAKSI ================= */}

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

          {/* Header */}

          <div className="flex justify-between items-center px-6 py-5 border-b bg-gradient-to-r from-green-700 to-green-600">

              <div>

                  <h2 className="text-xl font-bold text-white">
                      Data Transaksi
                  </h2>

                  <p className="text-green-100 text-sm mt-1">
                      Riwayat seluruh transaksi kas masuk dan kas keluar
                  </p>

              </div>

              <input
                  placeholder="Cari transaksi..."
                  value={search}
                  onChange={(e)=>setSearch(e.target.value)}
                  className="bg-white rounded-lg px-4 py-2 w-72 outline-none"
              />

          </div>

          <table className="w-full">

            <thead className="bg-gray-100">

            <tr>

                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-gray-600">
                    TANGGAL
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-gray-600">
                    NAMA
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-gray-600">
                    KATEGORI
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-gray-600">
                    KETERANGAN
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-gray-600">
                    TIPE
                </th>

                <th className="px-6 py-4 text-right text-sm font-semibold uppercase tracking-wider text-gray-600">
                    JUMLAH
                </th>

            </tr>

        </thead>

            <tbody className="divide-y divide-gray-100">

              {transaksi.map((item: any, index) => (

            <tr
                key={index}
                className="hover:bg-green-50 transition duration-200"
            >

                <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                  {new Date(item.tanggal).toLocaleDateString("id-ID", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })}
                </td>

                <td className="px-6 py-4 font-semibold text-gray-800">
                    {item.nama}
                </td>

                <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                        {item.kategori}
                    </span>
                </td>

                <td className="px-6 py-4 text-gray-600">
                    {item.keterangan}
                </td>

                <td className="px-6 py-4">

                    {item.jenis==="Masuk" ? (

                        <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">

                            <ArrowDownLeft size={14}/>

                            Masuk

                        </span>

                    ) : (

                        <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">

                            <ArrowUpRight size={14}/>

                            Keluar

                        </span>

                    )}

                </td>

                <td className={`px-6 py-4 text-right font-bold ${
                    item.jenis==="Masuk"
                    ? "text-green-600"
                    : "text-red-600"
                }`}>

                    {new Intl.NumberFormat("id-ID",{
                        style:"currency",
                        currency:"IDR",
                        minimumFractionDigits:0
                    }).format(item.jumlah)}

                </td>

                

            </tr>

            ))}

            </tbody>

          </table>
                    {/* ================= FOOTER TABLE ================= */}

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