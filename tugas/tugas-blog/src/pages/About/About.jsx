import Customer from "../../component/Customer/Customer";
import Footer from "../../component/Footer/Footer";
import Navbar from "../../component/MyNavbar/MyNavbar";
import Profile from "../../component/pages/Profile/Profile";

const About = () => {
  return (
    <div style={{ height: "70vh" }}>
      <Navbar />
      <Profile
        nama={"Haikal"}
        alamat={"Karamat"}
        Hobi={"Sholawatan"}
        umur={20}
      />
      <Customer />
      <Footer nama="Haikal Hakam" />
    </div>
  );
};

export default About;
