import axiosInstance from "../../../utils/axiosInstance";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddPesanan.css";

const AddPesanan = () => {
  const navigate = useNavigate();
  const [date, setDate] = useState("");
  const [total, setTotal] = useState(0);

  const [pelangganId, setPelangganId] = useState("");
  const [pelangganList, setPelangganList] = useState([]);

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    getPelanggan();
  }, []);

  const getPelanggan = async () => {
    try {
      const customers = await axiosInstance.get(
        `${import.meta.env.VITE_API_URL}/pelanggan`,
      );
      setPelangganList(customers.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      await axiosInstance.post(`${import.meta.env.VITE_API_URL}/pesanan`, {
        tanggal: date,
        total,
        pelanggan_id: pelangganId,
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
          <h3>Tambah Produk</h3>
        </div>

        <form onSubmit={handleSubmit} className="form-wrapper">
          {/* tanggal */}

          <div className="form-grid">
            <label htmlFor="tanggal">Tanggal</label>
            <input
              type="date"
              id="tanggal"
              onChange={(e) => setDate(e.target.value)}
              required
            />
            {errors.nama && (
              <span className="error" style={{ color: "red" }}>
                {errors.nama}
              </span>
            )}
          </div>

          {/* total */}

          <div className="form-grid">
            <label htmlFor="total">Total</label>
            <input
              type="number"
              id="total"
              onChange={(e) => setTotal(e.target.value)}
              required
            />
            {errors.total && (
              <span className="error" style={{ color: "red" }}>
                {errors.total}
              </span>
            )}
          </div>

          {/* Pelanggan */}

          <div className="form-grid">
            <label htmlFor="pelanggan">pelanggan</label>
            <select
              id="pelanggan"
              value={pelangganId}
              onChange={(e) => setPelangganId(e.target.value)}
              required
              className="form-input"
            >
              <option value={""} disabled>
                -- Pilih Pelanggan --
              </option>
              {pelangganList.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nama}
                </option>
              ))}
            </select>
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

export default AddPesanan;
