import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useOutletContext } from "react-router-dom";
import axios from "axios";

const Produk = () => {
  const [produk, setProduk] = useState([]);
  const [namaKategori, setNamaKategori] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();
  const navigate = useNavigate();

  useEffect(() => {
    getProductCategories();
    getCategories();
  }, []);

  const getProductCategories = async () => {
    try {
      const result = await axios.get(`${import.meta.env.VITE_API_URL}/produk`);
      setProduk(result.data.data);
      console.log(produk);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredData = produk.filter((product) => {
    return product.nama_barang?.toLowerCase().includes(search.toLowerCase());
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
      await axios.delete(`${import.meta.env.VITE_API_URL}/produk/${uuid}`);
      getProductCategories();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (uuid) => {
    navigate(`/dashboard/produk/edit/${uuid}`);
  };

  const getCategories = async () => {
    try {
      const categories = await axios.get(
        `${import.meta.env.VITE_API_URL}/jenis-produk`,
      );
      setNamaKategori(categories.data.data);
      console.log(categories.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const categoryName = (jenis_produk_id) => {
    const category = namaKategori.find((c) => c.id === jenis_produk_id);
    return category ? category.nama : "-";
  };

  return (
    <div>
      <div className="kategori-header">
        <h3>Daftar Produk</h3>
        <NavLink to="/dashboard/produk/add">Tambah Produk</NavLink>
      </div>

      <div className="table-wrapper">
        <table border={1}>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Stok</th>
              <th>Min Stok</th>
              <th>Harga</th>
              <th>Kategori</th>
              <th>Gambar</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((product, index) => (
              <tr>
                <td>{(currentPage - 1) * ITEM_PER_PAGE + index + 1}</td>
                <td>{product.nama_barang}</td>
                <td>{product.stok}</td>
                <td>{product.min_stok}</td>
                <td>Rp {product.harga.toLocaleString("id-ID")}</td>
                {/* <td>{namaKategori[product.jenis_produk_id - 1].nama}</td> */}
                <td>{categoryName(product.jenis_produk_id)}</td>
                <td>
                  <img src={product.url} alt="gambar" width={120} />
                </td>
                <td>
                  <button onClick={() => handleEdit(product.uuid)}>Edit</button>
                  <button onClick={() => handleDelete(product.uuid)}>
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

export default Produk;
