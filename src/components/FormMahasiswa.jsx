import { useState } from "react";

export default function FormMahasiswa({ onTambah }) {
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nama || !nim) return;
    onTambah({ nama, nim });
    setNama("");
    setNim("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded p-4 mb-6 max-w-md mx-auto"
    >
      <input
        type="text"
        placeholder="Nama Mahasiswa"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
        className="border p-2 w-full mb-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="text"
        placeholder="NIM"
        value={nim}
        onChange={(e) => setNim(e.target.value)}
        className="border p-2 w-full mb-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-200"
      >
        Tambah
      </button>
    </form>
  );
}