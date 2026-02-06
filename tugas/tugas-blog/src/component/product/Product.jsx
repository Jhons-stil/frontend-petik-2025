import "./Product.css";
import Search from "../Search/Search";
import { useEffect, useState } from "react";
const Product = ({ post = [] }) => {
  const [filteredProducts, setFilteredProducts] = useState(post);
  const [postTotal, setPostTotal] = useState(post.length);

  useEffect(() => {
    setFilteredProducts(post);
    setPostTotal(post.length);
  }, [post]);

  const onSearchChange = (searchTerm) => {
    const filteredData = post.filter((item) => {
      return item.judul.toLowerCase().includes(searchTerm.toLowerCase());
    });

    setFilteredProducts(filteredData);
    setPostTotal(filteredData.length);
  };
  return (
    <>
      <Search post={post} onSearchChange={onSearchChange} />
      <div className="produk text-center">
        {filteredProducts.map((item) => (
          <div key={item.id} className="product  m-4 p-4">
            <h3 className="my-4 text-white fw-bold">{item.judul}</h3>
            <img src={item.gambar} alt="Foto Buku" />
            <ul className=" mt-3 text-left">
              <li className=" ">Pengarang : {item.pengarang}</li>
              <li>Penerbit : {item.penerbit}</li>
            </ul>
            <button
              className="btn btn-light fw-bold"
              style={{ color: "#295d91" }}
            >
              Lihat Buku
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default Product;
