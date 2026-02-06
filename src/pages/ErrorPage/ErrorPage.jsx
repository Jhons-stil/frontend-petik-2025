import { Navigate, NavLink, useNavigate } from "react-router-dom";
import Navbar from "../../component/MyNavbar/MyNavbar";
import "./ErrorPage.css";
const ErrorPage = () => {
  const Navigate = useNavigate();
  return (
    <div className="hero-error">
      <Navbar />
      <div className="error">
        <h1>404 </h1>
        <span>Not Found</span>
        <p>Halaman yang anda akses tidak ditemukan</p>
      </div>
      <div className="btn-error">
        <NavLink to={"/"}> Home</NavLink>
        <button onClick={() => Navigate(-1)}>Kembali</button>
      </div>
    </div>
  );
};

export default ErrorPage;
