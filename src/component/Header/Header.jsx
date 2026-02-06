import "./Header.css";
const Header = () => {
  return (
    <div className="head">
      <div className="kata">
        <p>
          <h1 className="fw-bold">PerpusDig</h1>
          PerpusDig adalah aplikasi perpustakaan digital yang memberikan akses
          kepada penggunanya untuk menjadi pengelola dan anggota perpustakaan.
          Bekerja sama dengan ratusan penerbit ternama, PerpusDig menyediakan
          ribuan koleksi bacaan digital berupa buku, majalah, dan koran. Layanan
          PerpusDig dapat diakses melalui perangkat smartphone berbasis iOS dan
          Android.
        </p>
        <img src="public/images/siswa.png" alt="" />
      </div>
    </div>
  );
};

export default Header;
