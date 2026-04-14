import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Checkout.css";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import axiosInstance from "../../../utils/axiosInstance";

const Checkout = () => {
  const navigate = useNavigate();
  const { uuid } = useParams();
  const [produk, setProduk] = useState(null);
  const [pelanggan, setPelanggan] = useState(null);
  const [count, setCount] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDetailProduk();
    getPelanggan();
  }, []);

  const getDetailProduk = async () => {
    try {
      const res = await axiosInstance.get(
        `${import.meta.env.VITE_API_URL}/produk/${uuid}`,
      );
      setProduk(res.data.data);
      console.log(res.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const getPelanggan = async () => {
    try {
      const token = localStorage.getItem("token");
      const decoded = jwtDecode(token);

      const result = await axiosInstance.get(
        `${import.meta.env.VITE_API_URL}/pelanggan`,
      );

      const semuaPelanggan = result.data.data;

      const pelangganLogin = semuaPelanggan.find(
        (p) => p.user_id === decoded.userId,
      );

      // console.log("PEL LOGIN:", pelangganLogin);

      setPelanggan(pelangganLogin);
    } catch (error) {
      console.log(error);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };
  return (
    <div className="checkout-page">
      <nav className="navbar-container-check">
        <ul className="navcheck-list">
          <li className="navcheck-item-back">
            <button className="btn-back" onClick={handleBack}>
              ← Kembali
            </button>
          </li>

          <li className="navcheck-item-title">
            <h4>Checkout</h4>
          </li>

          <li className="navcheck-item-spacer"></li>
        </ul>
      </nav>

      <div className="container-main">
        <div className="stepper-container">
          <div className="step active">
            <div className="circle">1</div>
            <span>Informasi</span>
          </div>
          <div className="line"></div>
          <div className="step">
            <div className="circle">2</div>
            <span>Pembayaran</span>
          </div>
          <div className="line"></div>
          <div className="step">
            <div className="circle">3</div>
            <span>Selesai</span>
          </div>
        </div>
        <div className="container-card">
          <div className="card-container">
            <h3>Detail Produk</h3>
            <div className="card-head">
              <img src={produk.url} alt={"gambar Produk"} />
            </div>
            <div className="card-body">
              <span>{produk.kategori}</span>
              <p>{produk.nama_barang}</p>
              <p>Rp {produk.harga.toLocaleString("id-ID")}</p>
              <span>stok: {produk.stok}</span>
            </div>
          </div>

          <div className="container-pay">
            <div className="pay-body-1">
              <h3>Informasi Pembelian</h3>
              <div className="alert-pay">
                <p>Konco Edge</p>
                <span>081943313611</span>
              </div>
            </div>
            <div className="pay-body-2">
              <button
                className="btn-min"
                onClick={() => setCount((count) => count - 1)}
              >
                -
              </button>
              <p>{count}</p>
              <button
                className="btn-plus"
                onClick={() => setCount((count) => count + 1)}
              >
                +
              </button>
            </div>

            <div className="total-pay">
              <div className="harga-satuan">
                <p>Harga Satuan</p>
                <p>Rp 7.903</p>
              </div>
              <div className="jumlah-barang">
                <p>Jumlah </p>
                <p>1</p>
              </div>
              <hr />
              <div className="total">
                <p>Total</p>
                <p>Rp 7.903</p>
              </div>
            </div>
            <div className="btn-next">
              <button>Lanjut ke Pembayaran </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
