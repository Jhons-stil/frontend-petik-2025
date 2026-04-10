import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AddKartu = () => {
  const navigate = useNavigate();
  const [kode, setKode] = useState("");
  const [namaKartu, setNamaKartu] = useState("");
  const [diskon, setDiskon] = useState(0);
  const [iuran, setIuran] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {}, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/kartu`, {
        kode,
        nama: namaKartu,
        diskon,
        iuran,
      });
      navigate(-1);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="users-page">
        <div className="users-header">
          <h3>Tambah Kartu</h3>
        </div>

        <form onSubmit={handleSubmit} className="form-wrapper">
          {/* kode */}

          <div className="form-grid">
            <label htmlFor="kode">Kode</label>
            <input
              type="text"
              id="kode"
              onChange={(e) => setKode(e.target.value)}
              required
            />
            {errors.kode && (
              <span className="error" style={{ color: "red" }}>
                {errors.kode}
              </span>
            )}
          </div>

          {/* nama kartu */}

          <div className="form-grid">
            <label htmlFor="nama_kartu">Nama Kartu</label>
            <input
              type="text"
              id="nama_kartu"
              onChange={(e) => setNamaKartu(e.target.value)}
              required
            />
            {errors.nama_kartu && (
              <span className="error" style={{ color: "red" }}>
                {errors.nama_kartu}
              </span>
            )}
          </div>

          {/* diskon */}

          <div className="form-grid">
            <label htmlFor="diskon">Diskon</label>
            <input
              type="number"
              id="diskon"
              onChange={(e) => setDiskon(e.target.value)}
              required
            />
            {errors.diskon && (
              <span className="error" style={{ color: "red" }}>
                {errors.diskon}
              </span>
            )}
          </div>

          {/* diskon */}

          <div className="form-grid">
            <label htmlFor="iuran">Iuran</label>
            <input
              type="number"
              id="iuran"
              onChange={(e) => setIuran(e.target.value)}
              required
            />
            {errors.iuran && (
              <span className="error" style={{ color: "red" }}>
                {errors.iuran}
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

export default AddKartu;
