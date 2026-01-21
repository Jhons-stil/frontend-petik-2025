import "./Profile.css"
const Profile = ({nama, alamat, Hobi, umur}) => {
    return(
        <div className="profile">
            <h1>About me</h1>
            <ul>
                <li>Nama : {nama}</li>
                <li>Alamat : {alamat}</li>
                <li>Hobi : {Hobi}</li>
                <li>Umur : {umur}</li>
            </ul>
        </div>
    )
};

export default Profile