import React, { useEffect, useState } from "react";
import { NavLink, useOutletContext } from "react-router-dom";
import axiosInstance from "../../../utils/axiosInstance";

const History = () => {
  const [history, setHistory] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();

  useEffect(() => {
    getHistoryCategories();
  }, []);

  const getHistoryCategories = async () => {
    try {
      const result = await axiosInstance.get(
        `${import.meta.env.VITE_API_URL}/history`,
      );
      setHistory(result.data.data);
      console.log(history);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredData = history.filter((item) => {
    return item.user.username?.toLowerCase().includes(search.toLowerCase());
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
      await axiosInstance.delete(
        `${import.meta.env.VITE_API_URL}/history/${uuid}`,
      );
      getpesananCategories();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <div className="kategori-header">
        <h3>Daftar history</h3>
        <NavLink to="/dashboard/kategori/add">Tambah history</NavLink>
      </div>

      <div className="table-wrapper">
        <table border={1}>
          <thead>
            <tr>
              <th>No</th>
              <th>username</th>
              <th>Action</th>
              <th>Tabel</th>
              <th>Value</th>
              <th>Role</th>
              <th>Gambar</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((history, index) => (
              <tr>
                <td>{(currentPage - 1) * ITEM_PER_PAGE + index + 1}</td>
                <td>{history.user.username}</td>
                <td>{history.action}</td>
                <td>{history.table}</td>
                <td>{history.value}</td>
                <td>{history.user.role}</td>
                <td>
                  <img src={history.user.url} alt="gambar" width={120} />
                </td>

                <td>
                  <button>Edit</button>
                  <button onClick={() => handleDelete(history.uuid)}>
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

export default History;
