import Navbar from "../../component/Navbar/Navbar";
import Product from "../../component/product/Product";
import Footer from "../../component/Footer/Footer";
import post from "../../post.json";

const DaftarBuku = () => {
  return (
    <div style={{ marginTop: "5rem" }}>
      <Navbar />
      <Product post={post} />

      <Footer nama="Haikal Hakam" />
    </div>
  );
};

export default DaftarBuku;
