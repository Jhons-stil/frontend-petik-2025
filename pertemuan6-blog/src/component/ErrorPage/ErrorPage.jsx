import { Navigate, NavLink, useNavigate } from "react-router-dom";
import MyNavbar from "../MyNavbar/MyNavbar";

const ErrorPage = () => {
  const Navigate = useNavigate();
  return (
    <div>
      <MyNavbar />
      <h3>404 Halaman tidak ditemukan!</h3>
      <p>Oopps... Halaman yang kamu cari tidak ada.</p>
      <NavLink to={"/"}> Home</NavLink>
      <button onClick={() => Navigate(-1)}>Kembali</button>
    </div>
  );
};

export default ErrorPage;
