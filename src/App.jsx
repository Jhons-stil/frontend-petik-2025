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
import Dashboard from "./components/Dashboard/Dashboard";
import AddKartu from "./components/Pages/Kartu/AddKartu";
import EditKartu from "./components/Pages/Kartu/EditKartu";
import EditPelanggan from "./components/Pages/Pelanggan/EditPelanggan";
import EditProduk from "./components/Pages/Produk/EditProduk";
import EditPesanan from "./components/Pages/Pesanan/EditPesanan";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<h1>Hello World</h1>} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          {/** Pesanan */}
          <Route path="/dashboard/pesanan" element={<Pesanan />} />
          <Route path="/dashboard/pesanan/add" element={<AddPesanan />} />
          <Route
            path="/dashboard/pesanan/edit/:uuid"
            element={<EditPesanan />}
          />

          {/** produk */}
          <Route path="/dashboard/produk" element={<Produk />} />
          <Route path="/dashboard/produk/add" element={<AddProduk />} />
          <Route path="/dashboard/produk/edit/:uuid" element={<EditProduk />} />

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
          <Route
            path="/dashboard/pelanggan/edit/:uuid"
            element={<EditPelanggan />}
          />

          {/** Kartu */}
          <Route path="/dashboard/kartu" element={<Kartu />} />
          <Route path="/dashboard/kartu/add" element={<AddKartu />} />
          <Route path="/dashboard/kartu/edit/:uuid" element={<EditKartu />} />

          {/** user */}
          <Route path="/dashboard/users" element={<Users />} />

          {/** history */}
          <Route path="/dashboard/history" element={<History />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
