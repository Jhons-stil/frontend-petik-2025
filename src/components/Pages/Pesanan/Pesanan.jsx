import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useOutletContext } from "react-router-dom";
import axios from "axios";

const Pesanan = () => {
  const [pesanan, setPesanan] = useState([]);
  const [namaPelanggan, setNamaPelanggan] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();
  const navigate = useNavigate();

  useEffect(() => {
    getPesananCategories();
    getPelanggan();
  }, []);

  const getPesananCategories = async () => {
    try {
      const result = await axios.get(`${import.meta.env.VITE_API_URL}/pesanan`);
      setPesanan(result.data.data);
      console.log(pesanan);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredData = pesanan.filter((pesanan) => {
    return pesanan.pelanggan.nama?.toLowerCase().includes(search.toLowerCase());
  });

  const ITEM_PER_PAGE = 10;
  const totalPage = Math.ceil(filteredData.length / ITEM_PER_PAGE);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEM_PER_PAGE,
    currentPage * ITEM_PER_PAGE,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const handleDelete = async (uuid) => {
    const msg = window.confirm("Yakin ingin menghapus kategori ini?");

    if (!msg) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/pesanan/${uuid}`);
      getPesananCategories();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = async (uuid) => {
    navigate(`/dashboard/pesanan/edit/${uuid}`);
  };
  const getPelanggan = async () => {
    try {
      const pelanggan = await axios.get(
        `${import.meta.env.VITE_API_URL}/pelanggan`,
      );
      setNamaPelanggan(pelanggan.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const pelangganName = (pelanggan_id) => {
    const customer = namaPelanggan.find((c) => c.id === pelanggan_id);
    return customer ? customer.nama : "-";
  };
  return (
    <div>
      <div className="kategori-header">
        <h3>Daftar pesanan</h3>
        <NavLink to="/dashboard/pesanan/add">Tambah pesanan</NavLink>
      </div>

      <div className="table-wrapper">
        <table border={1}>
          <thead>
            <tr>
              <th>No</th>
              <th>tanggal</th>
              <th>total</th>
              <th>pelanggan_id</th>
              <th>Nama</th>
              <th>Nomor Hp</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((pesanan, index) => (
              <tr>
                <td>{(currentPage - 1) * ITEM_PER_PAGE + index + 1}</td>
                <td>{pesanan.tanggal}</td>
                <td>{pesanan.total}</td>
                <td>{pesanan.pelanggan_id}</td>
                <td>{pesanan.pelanggan.nama}</td>
                <td>{pesanan.pelanggan.no_hp}</td>

                <td>
                  <button onClick={() => handleEdit(pesanan.uuid)}>Edit</button>
                  <button onClick={() => handleDelete(pesanan.uuid)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}

      {totalPage > 1 && (
        <div className="pagination">
          <button
            className="btn-page"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            &laquo; Prev
          </button>
          {Array.from({ length: totalPage }).map((_, i) => (
            <button
              className="btn-page"
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              disabled={currentPage === i + 1}
            >
              {i + 1}
            </button>
          ))}
          <button
            className="btn-page"
            disabled={currentPage === totalPage}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            &raquo; Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Pesanan;
