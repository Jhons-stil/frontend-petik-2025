import "./Product.css";
import Search from "../Search/Search";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Button,
  Card,
  CardBody,
  CardSubtitle,
  CardText,
  CardTitle,
  Spinner,
} from "reactstrap";

const Product = ({ post = [] }) => {
  const [filteredProducts, setFilteredProducts] = useState(post);
  const [postTotal, setPostTotal] = useState(post.length);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Menggunakan URL API kamu
        const url =
          "https://bukuacak-9bdcb4ef2605.herokuapp.com/api/v1/book?page=1&year=2023&genre=Self-Improvement&keyword=Berani";
        const response = await axios.get(url);
        console.log(response.data.books[0].author.name);

        // Berdasarkan struktur JSON sebelumnya, data ada di response.data.books
        const dataBuku = response.data.books;

        setProducts(dataBuku);
        setFilteredProducts(dataBuku);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const onSearchChange = (searchTerm) => {
    const filteredData = products.filter((item) => {
      return item.title.toLowerCase().includes(searchTerm.toLowerCase());
    });

    setFilteredProducts(filteredData);
    setPostTotal(filteredData.length);
  };
  if (loading)
    return (
      <div className="d-flex flex-column justify-content-center align-items-center pt-3 ">
        <Spinner color="primary" type="grow">
          Loading...
        </Spinner>
        <h3 className="text-muted">Memuat Data........</h3>
      </div>
    );
  return (
    <>
      <Search post={post} onSearchChange={onSearchChange} />
      <div className="produk text-center">
        {filteredProducts.map((item) => (
          <div key={item._id}>
            <Card
              body
              style={{
                width: "20rem",
                height: "50rem",
                backgroundColor: "#295d91",
              }}
              className="text-white m-2"
            >
              <img alt="Sample" src={item.cover_image} />
              <CardBody>
                <CardTitle tag="h5">{item.title}</CardTitle>

                <CardText className="mt-3">
                  Pengarang:{item.author?.name || "Tidak ada nama"}
                </CardText>
                <CardText>Penerbit:{item.publisher}</CardText>
                <Button
                  className="btn btn-light fw-bold"
                  style={{ color: "#295d91" }}
                >
                  Lihat
                </Button>
              </CardBody>
            </Card>
          </div>
        ))}
      </div>
    </>
  );
};

export default Product;
