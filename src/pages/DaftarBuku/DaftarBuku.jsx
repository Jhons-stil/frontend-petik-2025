import Navbar from "../../component/MyNavbar/MyNavbar";
import Product from "../../component/product/Product";
import Footer from "../../component/Footer/Footer";
import post from "../../post.json";
import { useState } from "react";
import { Col, Row } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

const DaftarBuku = () => {
  const [form, setForm] = useState({
    judul: "",
    penerbit: "",
    pengarang: "",
    gambar: "",
  });

  const [bukuBaru, setBukuBaru] = useState([]);

  const semuaBuku = [...post, ...bukuBaru];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const addBuku = (data) => {
    setBukuBaru((prevBuku) => [...prevBuku, { id: Date.now(), ...data }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const gambarURL = "https://picsum.photos/seed/picsum/200/300";

    addBuku({ ...form, gambar: gambarURL });
    setForm({ judul: "", pengarang: "", penerbit: "", gambar: "" });
  };
  return (
    <div>
      <Navbar />
      <Product post={semuaBuku} />

      <Form onSubmit={handleSubmit}>
        <Row className="justify-content-center align-items-center my-5">
          <Col md={4} className=" p-5 rounded-3 shadow-lg">
            <h2
              className="fw-bold text-center pb-3"
              style={{ color: "#295d91" }}
            >
              Tambahkan Buku
            </h2>
            <Form.Group className="mb-3">
              <Form.Label>Judul buku</Form.Label>
              <Form.Control
                type="text"
                name="judul"
                value={form.judul}
                onChange={handleChange}
                placeholder="Masukan Judul Buku"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>penerbit</Form.Label>
              <Form.Control
                type="text"
                name="penerbit"
                value={form.penerbit}
                onChange={handleChange}
                placeholder="Masukan Penerbit Buku"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Pengarang</Form.Label>
              <Form.Control
                type="text"
                name="pengarang"
                value={form.pengarang}
                onChange={handleChange}
                placeholder="Masukan Pengarang Buku"
              />
            </Form.Group>

            <div className="d-flex justify-content-center">
              <Button
                style={{ background: "#295d91" }}
                type="submit"
                className="fw-bold"
              >
                Buat
              </Button>
            </div>
          </Col>
        </Row>
      </Form>
      <Footer nama="Haikal Hakam" />
    </div>
  );
};

export default DaftarBuku;
