import "./Product.css";
import Search from "../Search/Search";
import { useState } from "react";
const Product = ({ post = [] }) => {
  const [filteredProducts, setFilteredProducts] = useState(post);
  const [postTotal, setPostTotal] = useState(post.length);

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
      <div className="produk">
        {filteredProducts.map((item) => (
          <div key={item.id} className="product">
            <h2>{item.judul}</h2>
            <img src={item.gambar} alt="Foto Buku" />
            <ul>
              <li>Judul : {item.judul}</li>
              <li>Pengarang : {item.pengarang}</li>
              <li>Penerbit : {item.penerbit}</li>
            </ul>
            <button className="btn">Lihat Buku</button>
          </div>
        ))}
      </div>
    </>
  );
};

export default Product;
