import "./Profile.css";
const Profile = ({ nama, alamat, Hobi, umur }) => {
  return (
    <div className="profile d-flex flex-column justify-content-center align-items-center">
      <h1 className="fw-bold">About me</h1>
      <ul className="pt-0">
        <li>Nama : {nama}</li>
        <li>Alamat : {alamat}</li>
        <li>Hobi : {Hobi}</li>
        <li>Umur : {umur}</li>
      </ul>
    </div>
  );
};

export default Profile;
