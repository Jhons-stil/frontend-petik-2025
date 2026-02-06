import "./Customer.css";
const Customer = () => {
  return (
    <div className="customer">
      <h1 className="fw-bold">Manfaat PerpusDig</h1>
      <ul>
        <li>
          <i className="fa fa-book"></i>
          Tersedia ribuan buku, majalah, dan koran dari penerbit terkemuka.
        </li>
        <li>
          <i className="fa fa-building"></i>
          Menjadi media pembelajaran jarak jauh.
        </li>
        <li>
          <i className="fa fa-chart-pie"></i>
          Meningkatkan poin akreditasi sekolah.
        </li>
        <li>
          <i className="fa fa-city"></i>
          Sarana rekreasi sekaligus informasi bagi siswa dan staf pengajar.
        </li>
      </ul>
    </div>
  );
};

export default Customer;
