import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./LandingPage.css";
import axios from "axios";

const LandingPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [search, setSearch] = useState("");
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [kategori, setKategori] = useState([]);
  const [produk, setProduk] = useState([]);
  const [kategoriFilterId, setFilterKategoriId] = useState(null);

  const controlNavbar = () => {
    if (window.scrollY > lastScrollY) {
      setShow(false);
    } else {
      setShow(true);
    }
    setLastScrollY(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);
    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };
  }, [lastScrollY]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleBuy = (uuid) => {
    return navigate(`/checkout/${uuid}`);
  };

  const getUserLogin = () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        console.log("Akun belom pernah login, data tidak bisa ditampilkan");
        return;
      }
      const decoded = jwtDecode(token);
      setUsername(decoded.username);
      // console.log(decoded);
    } catch (error) {
      console.log(error.response);
    }
  };

  useEffect(() => {
    getUserLogin();
    getCategories();
    getProduk();
  }, []);

  const getCategories = async () => {
    try {
      const token = localStorage.getItem("token");
      const result = await axios.get(
        `${import.meta.env.VITE_API_URL}/jenis-produk`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setKategori(result.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const getProduk = async () => {
    try {
      const token = localStorage.getItem("token");
      const result = await axios.get(`${import.meta.env.VITE_API_URL}/produk`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setProduk(result.data.data);
      console.log(result);
    } catch (error) {
      console.log(error.response);
    }
  };

  const produkFilter =
    kategoriFilterId === null
      ? produk
      : produk.filter((p) => p.jenis_produk_id === kategoriFilterId);
  return (
    <>
      <ul
        className={`navbar-landing-container ${show ? "nav-visible" : "nav-hidden"}`}
      >
        <li className="navland-icon">Petik Niaga</li>
        <li className="navland-button">Beranda</li>
        <li className="navland-button">produk</li>
        <li className="navland-button">Tentang</li>
        <li className="navland-button">Kontak</li>

        <li className="navland-item-search">
          <input
            className="input-search"
            type="text"
            name="search"
            id="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Cari produk..."
          />
        </li>
        <li className="navland-item-name">Haloo👋 {username}</li>
        <li className="profile-item-land">🛒</li>
        <li className="navland-item menu">
          <button className="logout-land" onClick={handleLogout}>
            Logout
          </button>
        </li>
      </ul>

      <div className="hero-land">
        <h1>Belanja Mudah, Harga Terbaik</h1>
        <p>Temukan berbagai produk berkualitas di PeTIK Niaga</p>
        <button>Lihat Produk</button>
      </div>

      <div className="btn-container-land">
        <h3 className="judul-kategori-land">Kategori</h3>
        <button className="btn-item" onClick={() => setFilterKategoriId(null)}>
          Semua
        </button>

        {kategori.map((category) => (
          <button
            key={category.id}
            className="btn-item"
            onClick={() => setFilterKategoriId(category.id)}
          >
            {category.nama}
          </button>
        ))}
      </div>

      <div className="grid-container">
        {produkFilter.map((item) => (
          <div className="grid-card" key={item.uuid}>
            <div className="grid-head">
              <img src={item.url} alt={item.nama_barang} />
            </div>
            <div className="grid-item">
              <span>
                {kategori.find(
                  (category) => category.id === item.jenis_produk_id,
                )?.nama || "Kategori"}
              </span>
              <h4>{item.nama_barang}</h4>
              <span>Stokk: {item.stok}</span>
            </div>
            <p className="harga">
              Rp {Number(item.harga).toLocaleString("id-ID")}
            </p>
            <div className="btn-wrapper-card">
              <button className="btn-keranjang">+ Keranjang</button>

              <button className="btn-beli" onClick={handleBuy(item.uuid)}>
                Beli Sekarang
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default LandingPage;
