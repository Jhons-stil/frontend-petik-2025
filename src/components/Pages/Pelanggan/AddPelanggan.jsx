import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../../utils/axiosInstance";

const AddPelanggan = () => {
  const navigate = useNavigate();
  const [namaPelanggan, setNamaPelanggan] = useState("");
  const [gender, setGender] = useState("");
  const [noHp, setNoHp] = useState(0);
  const [alamat, setAlamat] = useState(0);
  const [tglLahir, setTglLahir] = useState("");
  const [namaKartu, setNamaKartu] = useState("");
  const [username, setUsername] = useState("");
  const [preview, setPreview] = useState(null);
  const [usernameList, setUsernameList] = useState([]);
  const [kartuList, setKartuList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {}, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      await axiosInstance.post(`${import.meta.env.VITE_API_URL}/produk`, {
        nama: namaPelanggan,
        gender,
        no_hp: noHp,
        alamat,
        tgl_lahir: tglLahir,
        kartu_id: namaKartu,
        username_id: username,
      });
    } catch (error) {}
  };

  const handleChangeImage = (e) => {
    const file = e.target.files[0];
    setGambar(file);
    setPreview(URL.createObjectURL(file));
  };
  return (
    <div>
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
    </div>
  );
};

export default AddPelanggan;
