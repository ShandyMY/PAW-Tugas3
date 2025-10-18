import { useState } from "react";
import FormMahasiswa from "./components/FormMahasiswa";
import TabelMahasiswa from "./components/TabelMahasiswa";

function App() {
  const [mahasiswa, setMahasiswa] = useState([]);

  const tambahMahasiswa = (data) => {
    setMahasiswa([...mahasiswa, data]);
  };

  const hapusMahasiswa = (index) => {
    setMahasiswa(mahasiswa.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
        Manajemen Data Mahasiswa
      </h1>
      <FormMahasiswa onTambah={tambahMahasiswa} />
      <TabelMahasiswa data={mahasiswa} onHapus={hapusMahasiswa} />
    </div>
  );
}

export default App;