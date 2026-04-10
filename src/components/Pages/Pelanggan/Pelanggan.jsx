import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useOutletContext } from "react-router-dom";
import axios from "axios";

const Pelanggan = () => {
  const [pelanggan, setPelanggan] = useState([]);
  const [namaUser, setNamaUser] = useState([]);
  const [namaKartu, setNamaKartu] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();
  const navigate = useNavigate();

  useEffect(() => {
    getPelangganCategories();
    getUser();
    getKartu();
  }, []);

  const getPelangganCategories = async () => {
    try {
      const result = await axios.get(
        `${import.meta.env.VITE_API_URL}/pelanggan`,
      );
      setPelanggan(result.data.data);
      console.log(pelanggan);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredData = pelanggan.filter((item) => {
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
    const msg = window.confirm("Yakin ingin menghapus pelanggan ini?");

    if (!msg) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/pelanggan/${uuid}`);
      getpelangganCategories();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (uuid) => {
    navigate(`/dashboard/pelanggan/edit/${uuid}`);
  };

  const getUser = async () => {
    try {
      const user = await axios.get(`${import.meta.env.VITE_API_URL}/users`);
      setNamaUser(user.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const username = (user_id) => {
    const user = namaUser.find((u) => u.id === user_id);
    return user ? user.username : "-";
  };

  const getKartu = async () => {
    try {
      const kartu = await axios.get(`${import.meta.env.VITE_API_URL}/kartu`);
      setNamaKartu(kartu.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const kartuName = (kartu_id) => {
    const kartu = namaKartu.find((k) => k.id === kartu_id);
    return kartu ? kartu.nama : "-";
  };

  return (
    <div>
      <div className="kategori-header">
        <h3>Daftar pelanggan</h3>
        <NavLink to="/dashboard/pelanggan/add">Tambah pelanggan</NavLink>
      </div>

      <div className="table-wrapper">
        <table border={1}>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Jenis Kelamin</th>
              <th>Nomor Hp</th>
              <th>Alamat</th>
              <th>Tanggal Lahir</th>
              <th>Username</th>
              <th>Kartu</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((pelanggan, index) => (
              <tr>
                <td>{(currentPage - 1) * ITEM_PER_PAGE + index + 1}</td>
                <td>{pelanggan.nama}</td>
                <td>{pelanggan.gender}</td>
                <td>{pelanggan.no_hp}</td>
                <td>{pelanggan.alamat}</td>
                <td>{pelanggan.tgl_lahir}</td>
                <td>{username(pelanggan.user_id)}</td>
                <td>{kartuName(pelanggan.kartu_id)}</td>

                <td>
                  <button onClick={() => handleEdit(pelanggan.uuid)}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(pelanggan.uuid)}>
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

export default Pelanggan;
