import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useOutletContext } from "react-router-dom";
import axios from "axios";

const Kartu = () => {
  const [kartu, setKartu] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();
  const navigate = useNavigate();

  useEffect(() => {
    getKartuCategories();
  }, []);

  const getKartuCategories = async () => {
    try {
      const result = await axios.get(`${import.meta.env.VITE_API_URL}/kartu`);
      setKartu(result.data.data);
      console.log(kartu);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredData = kartu.filter((item) => {
    return item.nama?.toLowerCase().includes(search.toLowerCase());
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
    const msg = window.confirm("Yakin ingin menghapus kartu ini?");

    if (!msg) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/kartu/${uuid}`);
      getkartuCategories();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = async (uuid) => {
    navigate(`/dashboard/kartu/edit/${uuid}`);
  };
  return (
    <div>
      <div className="kategori-header">
        <h3>Daftar kartu</h3>
        <NavLink to="/dashboard/kartu/add">Tambah kartu</NavLink>
      </div>

      <div className="table-wrapper">
        <table border={1}>
          <thead>
            <tr>
              <th>No</th>
              <th>Kode</th>
              <th>Nama</th>
              <th>Diskon</th>
              <th>Iuran</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((kartu, index) => (
              <tr>
                <td>{(currentPage - 1) * ITEM_PER_PAGE + index + 1}</td>
                <td>{kartu.kode}</td>
                <td>{kartu.nama}</td>
                <td>{kartu.diskon}</td>
                <td>{kartu.iuran}</td>

                <td>
                  <button onClick={() => handleEdit(kartu.uuid)}>Edit</button>
                  <button onClick={() => handleDelete(kartu.uuid)}>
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

export default Kartu;
