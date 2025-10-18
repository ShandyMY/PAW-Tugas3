export default function TabelMahasiswa({ data, onHapus }) {
  return (
    <div className="overflow-x-auto max-w-2xl mx-auto">
      <table className="table-auto w-full bg-white shadow-md rounded">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="px-4 py-2">Nama</th>
            <th className="px-4 py-2">NIM</th>
            <th className="px-4 py-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="3" className="text-center p-4 text-gray-500">
                Belum ada data
              </td>
            </tr>
          ) : (
            data.map((mhs, i) => (
              <tr key={i} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2">{mhs.nama}</td>
                <td className="px-4 py-2">{mhs.nim}</td>
                <td className="px-4 py-2 text-center">
                  <button
                    onClick={() => onHapus(i)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition duration-200"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}