import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditKartu = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [namaKartu, setNamaKartu] = useState("");
  const [namaKode, setNamaKode] = useState("");
  const [angkaDiskon, setAngkaDiskon] = useState("");
  const [angkaIuran, setAngkaIuran] = useState("");

  const [errors, setErrors] = useState({});
  const { uuid } = useParams();

  useEffect(() => {
    getKartuByUUID();
  }, []);

  const getKartuByUUID = async () => {
    setLoading(true);
    try {
      const kartu = await axios.get(
        `${import.meta.env.VITE_API_URL}/kartu/${uuid}`,
      );
      setNamaKode(kartu.data.data.kode);
      setNamaKartu(kartu.data.data.nama);
      setAngkaDiskon(kartu.data.data.diskon);
      setAngkaIuran(kartu.data.data.iuran);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  };

  const handleSumbit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/kartu/${uuid}`, {
        kode: namaKode,
        nama: namaKartu,
        diskon: angkaDiskon,
        iuran: angkaIuran,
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
      <div className="users-header">
        <h3>Edit Kartu</h3>
      </div>

      <form onSubmit={handleSumbit} className="form-wrapper">
        <div className="form-grid">
          <label htmlFor="nama_kode">Kode Kartu</label>
          <input
            type="text"
            id="nama_kode"
            placeholder="Contoh: DMO"
            onChange={(e) => setNamaKode(e.target.value)}
            required
            value={namaKode}
          />

          {errors.nama_kode && (
            <span className="error" style={{ color: "red" }}>
              {errors.nama_kode}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="nama">Nama Kartu</label>
          <input
            type="text"
            id="nama"
            onChange={(e) => setNamaKartu(e.target.value)}
            required
            value={namaKartu}
          />

          {errors.nama && (
            <span className="error" style={{ color: "red" }}>
              {errors.nama}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="angka_diskon">Diskon</label>
          <input
            type="number"
            id="angka_diskon"
            onChange={(e) => setAngkaDiskon(e.target.value)}
            required
            value={angkaDiskon}
          />

          {errors.angka_diskon && (
            <span className="error" style={{ color: "red" }}>
              {errors.angka_diskon}
            </span>
          )}
        </div>

        <div className="form-grid">
          <label htmlFor="angka_iuran">Iuran</label>
          <input
            type="number"
            id="angka_iuran"
            onChange={(e) => setAngkaIuran(e.target.value)}
            required
            value={angkaIuran}
          />

          {errors.angka_iuran && (
            <span className="error" style={{ color: "red" }}>
              {errors.angka_iuran}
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

export default EditKartu;
