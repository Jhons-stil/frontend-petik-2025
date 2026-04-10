import axios from "axios";
import React, { useEffect, useState } from "react";
import { data, useNavigate, useParams } from "react-router-dom";
import "./AddPelanggan.css";

const EditPelanggan = () => {
  const navigate = useNavigate();
  const [namaPelanggan, setNamaPelanggan] = useState("");
  const [gender, setGender] = useState("");
  const [noHp, setNoHp] = useState(0);
  const [alamat, setAlamat] = useState("");
  const [tglLahir, setTglLahir] = useState("");

  const [selectedUser, setSelectedUser] = useState("");
  const [userList, setUserList] = useState([]);
  const [kartuId, setKartuId] = useState("");
  const [kartuList, setKartuList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const { uuid } = useParams();

  useEffect(() => {
    getKartu();
    getUsers();
    getPelangganByUUID();
  }, []);

  const getUsers = async () => {
    try {
      const user = await axios.get(`${import.meta.env.VITE_API_URL}/users`);
      setUserList(user.data.data);
      console.log(user.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const getKartu = async () => {
    try {
      const kartu = await axios.get(`${import.meta.env.VITE_API_URL}/kartu`);
      setKartuList(kartu.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const getPelangganByUUID = async () => {
    setLoading(true);
    try {
      const pelanggan = await axios.get(
        `${import.meta.env.VITE_API_URL}/pelanggan/${uuid}`,
      );
      setNamaPelanggan(pelanggan.data.data.nama);
      setGender(pelanggan.data.data.gender);
      setNoHp(pelanggan.data.data.no_hp);
      setAlamat(pelanggan.data.data.alamat);
      setTglLahir(pelanggan.data.data.tgl_lahir);
      setSelectedUser(pelanggan.data.data.user_id);
      setKartuId(pelanggan.data.data.kartu_id);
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
      await axios.put(`${import.meta.env.VITE_API_URL}/pelanggan/${uuid}`, {
        nama: namaPelanggan,
        gender,
        no_hp: noHp,
        alamat,
        tgl_lahir: tglLahir,
        user_id: selectedUser,
        kartu_id: kartuId,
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
          <h3>Edit pelanggan</h3>
        </div>

        <form onSubmit={handleSubmit} className="form-wrapper">
          {/* Nama  */}

          <div className="form-grid">
            <label htmlFor="nama">Nama</label>
            <input
              type="text"
              id="nama"
              value={namaPelanggan}
              onChange={(e) => setNamaPelanggan(e.target.value)}
              required
            />
            {errors.nama && (
              <span className="error" style={{ color: "red" }}>
                {errors.nama}
              </span>
            )}
          </div>

          {/* Jenis Kelamin */}

          <div className="form-grid">
            <label htmlFor="gender">Jenis Kelamin</label>
            <div className="radio-group-container">
              <input
                type="radio"
                id="gender"
                value="L"
                checked={gender === "L"}
                onChange={(e) => setGender(e.target.value)}
                required
              />
              <label htmlFor="gender" className="radio-item">
                <span className="radio-label-text">Laki-laki</span>
              </label>
              <input
                type="radio"
                id="gender"
                value="P"
                checked={gender === "P"}
                onChange={(e) => setGender(e.target.value)}
                required
              />
              <label htmlFor="gender" className="radio-item">
                <span className="radio-label-text">Perempuan</span>
              </label>
              {errors.stok && (
                <span className="error" style={{ color: "red" }}>
                  {errors.stok}
                </span>
              )}
            </div>
          </div>

          {/* tanggal lahir */}

          <div className="form-grid">
            <label htmlFor="tgl_lahir">Tanggal Lahir</label>
            <input
              type="date"
              id="tgl_lahir"
              value={tglLahir}
              onChange={(e) => setTglLahir(e.target.value)}
              required
            />
            {errors.tgl_lahir && (
              <span className="error" style={{ color: "red" }}>
                {errors.tgl_lahir}
              </span>
            )}
          </div>

          {/* No Hp */}

          <div className="form-grid">
            <label htmlFor="no_hp">No Hp</label>
            <input
              type="number"
              id="no_hp"
              value={noHp}
              onChange={(e) => setNoHp(e.target.value)}
              required
            />
            {errors.no_hp && (
              <span className="error" style={{ color: "red" }}>
                {errors.no_hp}
              </span>
            )}
          </div>

          {/* Alamat */}

          <div className="form-grid">
            <label htmlFor="alamat">Alamat</label>
            <input
              type="text"
              id="alamat"
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              required
            />
            {errors.alamat && (
              <span className="error" style={{ color: "red" }}>
                {errors.alamat}
              </span>
            )}
          </div>

          {/* username */}

          <div className="form-grid">
            <label htmlFor="username">Username</label>
            <select
              id="username"
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              required
              className="form-input"
            >
              <option value={""} disabled>
                -- Pilih User --
              </option>
              {userList.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.username}
                </option>
              ))}
            </select>
          </div>

          {/* kartu */}

          <div className="form-grid">
            <label htmlFor="kartu_id">Kartu</label>
            <select
              id="kartu_id"
              value={kartuId}
              onChange={(e) => setKartuId(e.target.value)}
              required
              className="form-input"
            >
              <option value={""} disabled>
                -- Pilih Kartu --
              </option>
              {kartuList.map((p) => (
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

export default EditPelanggan;
