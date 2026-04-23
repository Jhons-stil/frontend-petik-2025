import { Route, Routes } from "react-router-dom";

import Kategori from "./components/Pages/Kategori/Kategori";
import DashboardLayout from "./components/Pages/DashboardLayout/DashboardLayout";
import AddKategori from "./components/Pages/Kategori/AddKategori";
import Produk from "./components/Pages/Produk/Produk";
import EditKategori from "./components/Pages/Kategori/EditKategori";
import AddProduk from "./components/Pages/Produk/AddProduk";
import Kartu from "./components/Pages/Kartu/Kartu";
import Pelanggan from "./components/Pages/Pelanggan/Pelanggan";
import Pesanan from "./components/Pages/Pesanan/Pesanan";
import Users from "./components/Pages/Users/Users";
import History from "./components/Pages/History/History";
import AddPesanan from "./components/Pages/Pesanan/AddPesanan";
import AddPelanggan from "./components/Pages/Pelanggan/AddPelanggan";
import Dashboard from "./components/Pages/Dashboard/Dashboard";
import AddUsers from "./components/Pages/Users/AddUsers";
import Login from "./components/Pages/Login/Login";
import LandingPage from "./components/Pages/LandingPage/LandingPage";
import Checkout from "./components/Pages/Checkout/Checkout";
import CheckoutSelesai from "./components/Pages/Checkout/CheckoutSelesai";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/checkout/:uuid" element={<Checkout />} />
        <Route path="/checkout/selesai" element={<CheckoutSelesai />} />
        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          {/** Pesanan */}
          <Route path="/dashboard/pesanan" element={<Pesanan />} />
          <Route path="/dashboard/pesanan/add" element={<AddPesanan />} />

          {/** produk */}
          <Route path="/dashboard/produk" element={<Produk />} />
          <Route path="/dashboard/produk/add" element={<AddProduk />} />
          <Route path="/dashboard/produk/edit" element={<EditKategori />} />

          {/** Jenis Produk */}
          <Route path="/dashboard/kategori" element={<Kategori />} />
          <Route path="/dashboard/kategori/add" element={<AddKategori />} />
          <Route
            path="/dashboard/kategori/edit/:uuid"
            element={<EditKategori />}
          />

          {/** Pelanggan */}
          <Route path="/dashboard/pelanggan" element={<Pelanggan />} />
          <Route path="/dashboard/pelanggan/add" element={<AddPelanggan />} />

          {/** Kartu */}
          <Route path="/dashboard/kartu" element={<Kartu />} />

          {/** user */}
          <Route path="/dashboard/users" element={<Users />} />
          <Route path="/dashboard/users/add" element={<AddUsers />} />

          {/** history */}
          <Route path="/dashboard/history" element={<History />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
