"use client";

import { useEffect, useState } from "react";
import Header from "./Header";
import Swal from "sweetalert2";
import { successAlert, errorAlert, warningAlert } from "@/lib/alert";
import {
  PlusSquare,
  Save,
  Filter,
  Download,
  Wallet,
  Receipt,
  Landmark,
  Building2,
  TrendingUp,
  Pencil,
  Trash2,
  RotateCcw,
} from "lucide-react";

interface Kategori {
  id: number;
  nama_kategori: string;
}

interface Transaksi {
  id: number;
  tanggal: string;
  nama_kategori: string;
  penerima: string;
  jumlah: number;
  keterangan: string;
}

export default function KasKeluar() {
  /* ===================== FORM ===================== */
  
    const [tanggal, setTanggal] = useState("");
    const [kategoriId, setKategoriId] = useState("");
    const [penerima, setPenerima] = useState("");
    const [jumlah, setJumlah] = useState("");
    const [keterangan, setKeterangan] = useState("");
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const perPage = 9;
  
    /* ===================== DATA ===================== */
  
    const [kategori, setKategori] = useState<Kategori[]>([]);
    const [transaksi, setTransaksi] = useState<Transaksi[]>([]);
  
    const [summary, setSummary] = useState({
      totalKeluar: 0,
      transaksi: 0,
      total_bulan: 0,
      anggaran: 0
    });
  
    /* ===================== LOAD ===================== */
  
    useEffect(() => {
      loadKategori();
      loadKasKeluar();
    }, [search]);
  
    /* ===================== LOAD KATEGORI ===================== */
  
    const loadKategori = async () => {
      try {
        const res = await fetch("/api/kategori_keluar");
        const data = await res.json();
  
        setKategori(data);
      } catch (err) {
        console.log(err);
      }
    };
  
    /* ===================== LOAD DATA ===================== */
  

    const loadKasKeluar = async () => {

      try {

        const res = await fetch(
          `/api/kas_keluar?search=${encodeURIComponent(search)}`
        );

        const data = await res.json();

        if (data.success) {
          setTransaksi(data.transaksi);
          setSummary(data.summary);
        }

      } catch (err) {
        console.log(err);
      }

    };
      
    /* ===================== SIMPAN ===================== */
  
    const simpanKasKeluar = async () => {
  
      if (
        !tanggal ||
        !kategoriId ||
        !penerima ||
        !jumlah
      ) {
        await warningAlert(
          "Info",
          `Lengkapi semua data!`
        );
        return;
      }
  
      try {
  
        const res = await fetch("/api/kas_keluar", {
          method: "POST",
  
          headers: {
            "Content-Type": "application/json",
          },
  
          body: JSON.stringify({
            tanggal,
            kategori_id: Number(kategoriId),
            penerima,
            jumlah: Number(jumlah.replace(/\./g, "")),
            keterangan,
          }),
        });
  
        const hasil = await res.json();
  
        if (hasil.success) {
  
          await successAlert(
            "Success",
            `Transaksi Berhasil Disimpan!`
          );
  
          setTanggal("");
          setKategoriId("");
          setPenerima("");
          setJumlah("");
          setKeterangan("");
  
          loadKasKeluar();
  
        } else {
  
          await errorAlert(
            "Success",
            `Gagal menyimpan transaksi.`
          );
  
        }
  
      } catch (err) {
  
        console.log(err);
  
      }
  
    };
  
    const updateKasKeluar = async () => {
    if (!editId) return;
  
    const result = await Swal.fire({
      title: "Update Transaksi?",
      text: "Pastikan data yang dimasukkan sudah benar.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#15803d",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Ya, Update",
      cancelButtonText: "Batal",
    });
  
    if (!result.isConfirmed) return;
  
    try {
      const res = await fetch("/api/kas_keluar", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: editId,
          tanggal,
          kategori_id: Number(kategoriId),
          penerima,
          jumlah: Number(jumlah.replace(/\./g, "")),
          keterangan,
        }),
      });
  
      const data = await res.json();
  
      if (data.success) {
        await Swal.fire({
          title: "Berhasil!",
          text: "Transaksi berhasil diperbarui.",
          icon: "success",
          confirmButtonColor: "#15803d",
        });
  
        setEditId(null);
        setTanggal("");
        setKategoriId("");
        setPenerima("");
        setJumlah("");
        setKeterangan("");
  
        loadKasKeluar();
      } else {
        Swal.fire({
          title: "Gagal",
          text: "Data gagal diperbarui.",
          icon: "error",
        });
      }
    } catch (err) {
      console.log(err);
  
      Swal.fire({
        title: "Error",
        text: "Terjadi kesalahan.",
        icon: "error",
      });
    }
  };
  
    const hapusKasKeluar = async (id: number) => {
    const result = await Swal.fire({
      title: "Hapus Transaksi?",
      text: "Data yang dihapus tidak dapat dikembalikan.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Ya, Hapus",
      cancelButtonText: "Batal",
    });
  
    if (!result.isConfirmed) return;
  
    try {
      const res = await fetch("/api/kas_keluar", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });
  
      const data = await res.json();
  
      if (data.success) {
        await Swal.fire({
          title: "Berhasil!",
          text: "Transaksi berhasil dihapus.",
          icon: "success",
          confirmButtonColor: "#15803d",
        });
  
        loadKasKeluar();
      } else {
        Swal.fire({
          title: "Gagal",
          text: "Data gagal dihapus.",
          icon: "error",
        });
      }
    } catch (err) {
      console.log(err);
  
      Swal.fire({
        title: "Error",
        text: "Terjadi kesalahan.",
        icon: "error",
      });
    }
  };
  
    /* ===================== FORMAT RUPIAH ===================== */
  
    const rupiah = (angka: number) =>
      new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(angka);
  
    const formatRupiah = (value: string) => {
      // Hanya ambil angka
      const angka = value.replace(/\D/g, "");
  
      // Format ribuan Indonesia
      return new Intl.NumberFormat("id-ID").format(Number(angka || 0));
    };
  
    const totalPage = Math.ceil(summary.transaksi / perPage);
  
    const [editId, setEditId] = useState<number | null>(null);
  
    const editKasKeluar = (item: any) => {
  
      console.log(item.tanggal);
      setEditId(item.id);
  
      setTanggal(item.tanggal);
  
      setKategoriId(item.kategori_id.toString());
  
      setPenerima(item.penerima);
  
      setJumlah(
        new Intl.NumberFormat("id-ID").format(Number(item.jumlah))
      );
  
      setKeterangan(item.keterangan);
  
    };

    const refreshForm = () => {

        setEditId(null);
        setTanggal("");
        setKategoriId("");
        setPenerima("");
        setJumlah("");
        setKeterangan("");

    };

  return (
    <>
      <Header title="Kas Keluar" />

      <div className="bg-[#F5F7FA] h-[calc(100vh-80px)] overflow-y-auto p-8">

        {/* ================= SUMMARY ================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">

        {/* Total Pengeluaran */}

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

            <div className="h-1 bg-yellow-700"></div>

            <div className="p-5">

            <div className="flex justify-between items-start">

                <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center">

                <Wallet className="text-yellow-700" size={20} />

                </div>

                <span className="bg-yellow-100 text-yellow-700 text-xs font-semibold px-3 py-1 rounded-md">

                Bulan Ini

                </span>

            </div>

            <p className="text-gray-500 text-sm mt-5">

                Pengeluaran

            </p>

            <h2 className="text-4xl font-bold text-gray-800 mt-1">

                {rupiah(summary.total_bulan)}

            </h2>

            <div className="mt-5 w-full h-2 rounded-full bg-gray-200 overflow-hidden">

                <div className="w-[68%] h-full bg-yellow-700 rounded-full"></div>

            </div>

            </div>

        </div>

        {/* Jumlah Transaksi */}

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

            <div className="h-1 bg-blue-600"></div>

            <div className="p-5">

            <div className="flex justify-between items-start">

                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">

                <Receipt className="text-blue-600" size={20} />

                </div>

                <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-md">

                Volume

                </span>

            </div>

            <p className="text-gray-500 text-sm mt-5">

                Jumlah Transaksi

            </p>

            <h2 className="text-4xl font-bold text-gray-800 mt-1">

                {summary.transaksi} Transaksi

            </h2>

            <div className="mt-5 w-full h-2 rounded-full bg-gray-200 overflow-hidden">

                <div className="w-[68%] h-full bg-blue-700 rounded-full"></div>

            </div>

            </div>

        </div>

        {/* Sisa Anggaran */}

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

            <div className="h-1 bg-green-700"></div>

            <div className="p-5">

            <div className="flex justify-between items-start">

                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">

                <Landmark className="text-green-700" size={20} />

                </div>

                <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-md">

                Total

                </span>

            </div>

            <p className="text-gray-500 text-sm mt-5">

                Total Pengeluaran

            </p>

            <h2 className="text-4xl font-bold text-gray-800 mt-1">

                {rupiah(summary.totalKeluar)}

            </h2>

            <div className="mt-5 w-full h-2 rounded-full bg-gray-200 overflow-hidden">

                <div className="w-[68%] h-full bg-green-700 rounded-full"></div>

            </div>

            </div>

        </div>

        {/* Sisa Anggaran */}

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

            <div className="h-1 bg-red-700"></div>

            <div className="p-5">

            <div className="flex justify-between items-start">

                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">

                <Building2 className="text-red-700" size={20} />

                </div>

                <span className="bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-md">

                status

                </span>

            </div>

            <p className="text-gray-500 text-sm mt-5">

                Sisa Anggaran

            </p>

            <h2 className="text-4xl font-bold text-gray-800 mt-1">

                {rupiah(summary.anggaran)}

            </h2>

            <div className="mt-5 w-full h-2 rounded-full bg-gray-200 overflow-hidden">

                <div className="w-[68%] h-full bg-red-700 rounded-full"></div>

            </div>

            </div>

        </div>


        </div>

        <div className="grid grid-cols-3 gap-6">

          {/* ================= FORM ================= */}

          <div className="space-y-5">

            <div className="bg-white rounded-xl shadow-sm border border-gray-200">

              <div className="border-t-4 border-green-700 rounded-t-xl p-6">

                <div className="flex items-center justify-between mb-6">

                    <h2 className="flex items-center gap-2 text-gray-700 font-semibold text-xl">

                        <PlusSquare
                            size={20}
                            className="text-green-700"
                        />

                        {editId ? "Edit Pengeluaran" : "Add Pengeluaran"}

                    </h2>

                    <button
                        type="button"
                        onClick={refreshForm}
                        className="inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-sm transition"
                    >
                        <RotateCcw size={15} />
                        Refresh
                    </button>

                </div>

                <div className="space-y-5">

                  <div>

                    <label className="text-sm text-gray-700">

                      Tanggal Transaksi

                    </label>

                    <input
                      type="date"
                      value={tanggal}
                      onChange={(e) => setTanggal(e.target.value)}
                      className="mt-2 w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
                    />

                  </div>

                  <div>

                    <label className="text-sm text-gray-700">

                      Kategori

                    </label>

                    <select
                    value={kategoriId}
                    onChange={(e) => setKategoriId(e.target.value)}
                    className="mt-2 w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
                  >

                    <option value="">
                      Pilih Kategori...
                    </option>

                    {kategori.map((item) => (

                      <option
                        key={item.id}
                        value={item.id}
                      >
                        {item.nama_kategori}
                      </option>

                    ))}

                  </select>

                  </div>

                  {/* Sumber */}

                  <div>

                    <label className="text-sm text-gray-700">

                      Penerima

                    </label>

                    <input
                      type="text"
                      value={penerima}
                      onChange={(e) => setPenerima(e.target.value)}
                      placeholder="Contoh : Guru A"
                      className="mt-2 w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
                    />

                  </div>

                  <div>

                    <label className="text-sm text-gray-700">

                      Nominal (Rp)

                    </label>

                    <input
                      type="text"
                      value={jumlah}
                      onChange={(e) => setJumlah(formatRupiah(e.target.value))}
                      placeholder="Rp 0"
                      className="mt-2 w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
                    />

                  </div>

                  <div>

                    <label className="text-sm text-gray-700">

                      Keterangan / Deskripsi

                    </label>

                    <textarea
                      rows={4}
                      value={keterangan}
                      onChange={(e) => setKeterangan(e.target.value)}
                      placeholder="Contoh : Pembayaran SPP Bulan Juli"
                      className="mt-2 w-full border rounded-lg px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-green-600"
                    />

                  </div>

                  <div className="flex gap-3">

                    <button
                      onClick={editId ? updateKasKeluar : simpanKasKeluar}
                      className="w-full bg-green-700 hover:bg-green-800 transition text-white rounded-lg py-3 flex justify-center items-center gap-2"
                    >
                      <Save size={18} />

                      {editId ? "Update Transaksi" : "Simpan Transaksi"}

                    </button>

                  </div>

                </div>

              </div>

            </div>

            {/* Card */}

            

          </div>

          {/* ================= TABLE ================= */}

          <div className="col-span-2 bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden">

              {/* HEADER */}

              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 px-6 py-5 bg-gradient-to-r from-green-700 to-green-600">

                  <div>

                      <h2 className="text-2xl font-bold text-white">
                          Riwayat Pengeluaran
                      </h2>

                      <p className="text-green-100 text-sm mt-1">
                          Menampilkan data pengeluaran terbaru
                      </p>

                  </div>

                  <div className="relative">

                      <input
                          type="text"
                          placeholder="Cari penerima, kategori..."
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          className="w-72 rounded-xl bg-white py-3 pl-11 pr-4 shadow outline-none focus:ring-2 focus:ring-yellow-400"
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

              {/* TABLE */}

              <div className="overflow-x-auto">

                  <table className="min-w-full">

                      <thead className="bg-gray-100">

                          <tr className="text-gray-600 uppercase text-xs">

                              <th className="px-6 py-4 text-left">
                                  Tanggal
                              </th>

                              <th className="px-6 py-4 text-left">
                                  Penerima
                              </th>

                              <th className="px-6 py-4 text-left">
                                  Keterangan
                              </th>

                              <th className="px-6 py-4 text-right">
                                  Jumlah
                              </th>

                              <th className="px-6 py-4 text-center">
                                  Aksi
                              </th>

                          </tr>

                      </thead>

                      <tbody className="divide-y divide-gray-100">

                          {transaksi.length > 0 ? (

                              transaksi
                                  .slice((page - 1) * perPage, page * perPage)
                                  .map((item) => (

                                      <tr
                                          key={item.id}
                                          className="hover:bg-green-50 transition duration-200"
                                      >

                                          {/* Tanggal */}

                                          <td className="px-6 py-5 whitespace-nowrap">

                                              <div className="font-semibold text-gray-800">

                                                  {new Date(item.tanggal).toLocaleDateString(
                                                      "id-ID",
                                                      {
                                                          day: "2-digit",
                                                          month: "short",
                                                          year: "numeric",
                                                      }
                                                  )}

                                              </div>

                                              <div className="text-xs text-gray-400 mt-1">
                                                  Transaksi
                                              </div>

                                          </td>

                                          {/* Penerima */}

                                          <td className="px-6 py-5">

                                              <span className="inline-flex px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-semibold">

                                                  {item.nama_kategori}

                                              </span>

                                              <div className="mt-2 font-medium text-gray-700">

                                                  {item.penerima}

                                              </div>

                                          </td>

                                          {/* Keterangan */}

                                          <td className="px-6 py-5 text-gray-600">

                                              {item.keterangan || "-"}

                                          </td>

                                          {/* Jumlah */}

                                          <td className="px-6 py-5 text-right">

                                              <span className="text-lg font-bold text-red-600">

                                                  {rupiah(Number(item.jumlah))}

                                              </span>

                                          </td>

                                          {/* Aksi */}

                                          <td className="px-6 py-5">

                                              <div className="flex justify-center gap-3">

                                                  <button
                                                      onClick={() => editKasKeluar(item)}
                                                      title="Edit"
                                                      className="w-10 h-10 rounded-xl bg-blue-100 hover:bg-blue-600 hover:text-white transition flex items-center justify-center"
                                                  >
                                                      <Pencil size={18} />
                                                  </button>

                                                  <button
                                                      onClick={() => hapusKasKeluar(item.id)}
                                                      title="Hapus"
                                                      className="w-10 h-10 rounded-xl bg-red-100 hover:bg-red-600 hover:text-white transition flex items-center justify-center"
                                                  >
                                                      <Trash2 size={18} />
                                                  </button>

                                              </div>

                                          </td>

                                      </tr>

                                  ))

                          ) : (

                              <tr>

                                  <td
                                      colSpan={5}
                                      className="py-16 text-center"
                                  >

                                      <div className="flex flex-col items-center">

                                          <div className="text-6xl mb-3">
                                              💸
                                          </div>

                                          <p className="font-semibold text-gray-600">
                                              Belum ada data pengeluaran
                                          </p>

                                          <p className="text-sm text-gray-400 mt-1">
                                              Data akan muncul setelah transaksi ditambahkan.
                                          </p>

                                      </div>

                                  </td>

                              </tr>

                          )}

                      </tbody>

                  </table>

              </div>

              {/* FOOTER */}

              <div className="flex flex-col lg:flex-row justify-between items-center gap-4 px-6 py-5 bg-gray-50 border-t">

                  <span className="text-sm text-gray-500">
                      Total <b>{summary.transaksi}</b> transaksi
                  </span>

                  <div className="flex items-center gap-2">

                      <button
                          disabled={page === 1}
                          onClick={() => setPage(page - 1)}
                          className={`px-4 py-2 rounded-xl border transition ${
                              page === 1
                                  ? "opacity-50 cursor-not-allowed"
                                  : "hover:bg-gray-100"
                          }`}
                      >
                          ←
                      </button>

                      {Array.from({ length: totalPage }, (_, i) => (

                          <button
                              key={i + 1}
                              onClick={() => setPage(i + 1)}
                              className={`w-10 h-10 rounded-xl transition ${
                                  page === i + 1
                                      ? "bg-green-600 text-white shadow"
                                      : "bg-white border hover:bg-green-50"
                              }`}
                          >
                              {i + 1}
                          </button>

                      ))}

                      <button
                          disabled={page === totalPage}
                          onClick={() => setPage(page + 1)}
                          className={`px-4 py-2 rounded-xl border transition ${
                              page === totalPage
                                  ? "opacity-50 cursor-not-allowed"
                                  : "hover:bg-gray-100"
                          }`}
                      >
                          →
                      </button>

                  </div>

              </div>

          </div>

        </div>

      </div>

    </>
  );
}