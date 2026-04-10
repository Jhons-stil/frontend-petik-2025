import { Route, Routes } from "react-router-dom";

import Kategori from "./components/Pages/Kategori/Kategori";
import DashboardLayout from "./components/Pages/DashboardLayout/DashboardLayout";
import AddKategori from "./components/Pages/Kategori/AddKategori";
import Produk from "./components/Pages/Produk/Produk";
import EditKategori from "./components/Pages/Kategori/EditKategori";
import AddProduk from "./components/Pages/Produk/AddProduk";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<h1>Hello World</h1>} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route element={<h1>Dashboard</h1>} />
          {/** Pesanan */}
          <Route path="/dashboard/pesanan" element={<h1>pesanan</h1>} />

          {/** produk */}
          <Route path="/dashboard/produk" element={<Produk />} />
          <Route path="/dashboard/produk/add" element={<AddProduk />} />
          <Route path="/dashboard/produk/edit" element={<h1>Edit Produk</h1>} />

          {/** Jenis Produk */}
          <Route path="/dashboard/kategori" element={<Kategori />} />
          <Route path="/dashboard/kategori/add" element={<AddKategori />} />
          <Route
            path="/dashboard/kategori/edit/:uuid"
            element={<EditKategori />}
          />

          {/** Pelanggan */}
          <Route path="/dashboard/pelanggan" element={<h1>Pelanggan</h1>} />

          {/** Kartu */}
          <Route path="/dashboard/kartu" element={<h1>Kartu</h1>} />

          {/** user */}
          <Route path="/dashboard/users" element={<h1>users</h1>} />

          {/** history */}
          <Route path="/dashboard/history" element={<h1>history</h1>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
