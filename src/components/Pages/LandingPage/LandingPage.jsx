import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../../utils/axiosInstance";
import { jwtDecode } from "jwt-decode";

const LandingPage = () => {
  const navigate = useNavigate();
  const [produkList, setProdukList] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    getProduk();
    // cek apakah sudah login
    const token = localStorage.getItem("token");
    if (token) {
      setUser(jwtDecode(token));
    }
  }, []);

  const getProduk = async () => {
    try {
      const response = await axiosInstance.get(
        `${import.meta.env.VITE_API_URL}/produk`,
      );
      setProdukList(response.data.data);
    } catch (error) {
      console.log(error?.response);
    }
  };

  const handleBeli = (uuid) => {
    if (!user) {
      navigate("/login");
      return;
    }
    navigate(`/checkout/${uuid}`);
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };
  return (
    <div>
      <nav>
        <strong>Petik Niaga</strong>
        {user ? (
          <span>
            Halo, {user.username}
            <button onClick={() => handleLogout()}>Logout</button>
          </span>
        ) : (
          <a href="/login">Masuk</a>
        )}
      </nav>

      <div>
        {produkList.map((produk) => (
          <div
            style={{ border: "1px solid #ccc", margin: 8, padding: 8 }}
            key={produk.id}
          >
            <h4>{produk.nama_barang}</h4>
            <p>Harga: Rp {produk.harga.toLocaleString("id-ID")}</p>
            <p>Stok: {produk.stok}</p>
            <button
              onClick={() => handleBeli(produk.uuid)}
              disabled={produk.stok === 0}
            >
              {produkList.stok === 0 ? "Habis" : "Beli"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
