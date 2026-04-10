import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./AddProduk.css";

const EditProduk = () => {
  const navigate = useNavigate();
  const [namaProduk, setNamaProduk] = useState("");
  const [stok, setStok] = useState(0);
  const [minStok, setMinStok] = useState(0);
  const [harga, setHarga] = useState(0);
  const [kategori, setKategori] = useState("");
  const [gambar, setGambar] = useState(null);
  const [preview, setPreview] = useState(null);
  const [kategoriList, setKategoriList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { uuid } = useParams();

  useEffect(() => {
    getKategori();
    getProdukByUUID();
  }, []);

  const getKategori = async () => {
    try {
      const kategori = await axios.get(
        `${import.meta.env.VITE_API_URL}/jenis-produk`,
      );
      setKategoriList(kategori.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const getProdukByUUID = async () => {
    setLoading(true);
    try {
      const produk = await axios.get(
        `${import.meta.env.VITE_API_URL}/produk/${uuid}`,
      );
      (setNamaProduk(produk.data.data.nama_barang),
        setStok(produk.data.data.stok),
        setMinStok(produk.data.data.min_stok),
        setHarga(produk.data.data.harga),
        setKategori(produk.data.data.jenis_produk_id),
        setPreview(produk.data.data.url));
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/produk/${uuid}`,
        {
          nama_barang: namaProduk,
          stok,
          min_stok: minStok,
          harga,
          jenis_produk_id: kategori,
          gambar,
        },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      navigate(-1);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };

  const handleChangeImage = (e) => {
    const file = e.target.files[0];
    setGambar(file);
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="users-page">
      <div className="users-header">
        <h3>Tambah Produk</h3>
      </div>

      <form onSubmit={handleSubmit} className="form-wrapper">
        {/* Nama produk */}

        <div className="form-grid">
          <label htmlFor="nama_produk">Nama Produk</label>
          <input
            type="text"
            id="nama"
            value={namaProduk}
            placeholder="Contoh: Indomie Goreng"
            onChange={(e) => setNamaProduk(e.target.value)}
            required
          />
          {errors.nama && (
            <span className="error" style={{ color: "red" }}>
              {errors.nama}
            </span>
          )}
        </div>

        {/* stokk */}

        <div className="form-grid">
          <label htmlFor="stok">Stok</label>
          <input
            type="number"
            id="stok"
            value={stok}
            onChange={(e) => setStok(e.target.value)}
            required
          />
          {errors.stok && (
            <span className="error" style={{ color: "red" }}>
              {errors.stok}
            </span>
          )}
        </div>

        {/* min Stok */}

        <div className="form-grid">
          <label htmlFor="min_stok">Min Stok</label>
          <input
            type="number"
            id="min_stok"
            value={minStok}
            onChange={(e) => setMinStok(e.target.value)}
            required
          />
          {errors.min_stok && (
            <span className="error" style={{ color: "red" }}>
              {errors.min_stok}
            </span>
          )}
        </div>

        {/* Harga */}

        <div className="form-grid">
          <label htmlFor="harga">Harga</label>
          <input
            type="number"
            id="harga"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            required
          />
          {errors.harga && (
            <span className="error" style={{ color: "red" }}>
              {errors.harga}
            </span>
          )}
        </div>

        {/* nama_kategori */}

        <div className="form-grid">
          <label htmlFor="nama_kategori">Nama Kategori</label>
          <select
            id="nama_kategori"
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            required
            className="form-input"
          >
            <option value={""} disabled>
              -- Pilih Kategori --
            </option>
            {kategoriList.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nama}
              </option>
            ))}
          </select>
        </div>

        {/* gambar */}

        <div className="form-grid">
          <label htmlFor="gambar">Gambar</label>
          <input
            type="file"
            id="gambar"
            accept="image/*"
            onChange={handleChangeImage}
          />
          {preview && <img src={preview} alt="image-preview" width={220} />}
          {errors.global && (
            <span className="error" style={{ color: "red" }}>
              {errors.global}
            </span>
          )}
        </div>

        <div className="btn-group">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn-delete"
            disabled={loading}
          >
            Batal
          </button>

          <button type="submit" className="btn-tambah" disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProduk;
