import { Route, Routes } from "react-router-dom";

import Kategori from "./components/Pages/Kategori/Kategori";
import DashboardLayout from "./components/Pages/DashboardLayout/DashboardLayout";
import AddKategori from "./components/Pages/Kategori/AddKategori";
import Produk from "./components/Pages/Produk/Produk";
import Pesanan from "./components/Pages/Pesanan/Pesanan";
import Pelanggan from "./components/Pages/Pelanggan/Pelanggan";
import Kartu from "./components/Pages/Kartu/Kartu";
import Users from "./components/Pages/Users/Users";
import History from "./components/Pages/History/History";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<h1>Hello World</h1>} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route element={<h1>Dashboard</h1>} />
          {/** Pesanan */}
          <Route path="/dashboard/pesanan" element={<Pesanan />} />

          {/** produk */}
          <Route path="/dashboard/produk" element={<Produk />} />
          <Route
            path="/dashboard/produk/add"
            element={<h1>Tambah Produk</h1>}
          />
          <Route path="/dashboard/produk/edit" element={<h1>Edit Produk</h1>} />

          {/** Jenis Produk */}
          <Route path="/dashboard/kategori" element={<Kategori />} />
          <Route path="/dashboard/kategori/add" element={<AddKategori />} />

          {/** Pelanggan */}
          <Route path="/dashboard/pelanggan" element={<Pelanggan />} />

          {/** Kartu */}
          <Route path="/dashboard/kartu" element={<Kartu />} />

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
