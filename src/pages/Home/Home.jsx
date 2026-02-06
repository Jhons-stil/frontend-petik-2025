import Footer from "../../component/Footer/Footer";
import Navbar from "../../component/MyNavbar/MyNavbar";
import Header from "../../component/Header/Header";
import Customer from "../../component/Customer/Customer";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Header />
      <Customer />
      <Footer nama="Haikal Hakam" />
    </div>
  );
};

export default Home;
