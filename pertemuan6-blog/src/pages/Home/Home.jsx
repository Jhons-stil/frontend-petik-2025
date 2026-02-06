import {
  Container,
  Row,
  Col,
  Button,
  Card,
  CardBody,
  CardTitle,
} from "react-bootstrap";
import FooterClass from "../../component/MyFooter/MyFooter";
import MyNavbar from "../../component/MyNavbar/MyNavbar";
import hero_img from "../../assets/orang.svg";

const Home = () => {
  const categories = ["Teknologi", "Otomotif", "Fashoin", "Sporrt"];
  return (
    <div className="d-flex min-vh-100 flex-column">
      <MyNavbar />
      {/* Hero */}
      <div className="bg-primary text-light py-5 flex-fill d-flex align-items-center">
        <Container className="flex-fill d-flex align-items-center">
          <Row className="w-100 align-items-center">
            {/* kiri Hero: Text & CTA */}
            <Col md="6" className="mb-4 mb-md-0">
              <h1>Selamat Datang di PeTIK Blog</h1>
              <p className="lead">
                Pesantren Teknologi Informasi dan komunikasi (PeTIK) adalah
                lembaga pendidikan yang fokus pada pengembangan keterampilan IT,
                Khususnya web development, mobile development dan jaringan.
              </p>
              <p>
                Bergabunglah dengan kami dan tingkatkan keahlianmu di dunia
                digital bersama mentor dan praktisi industri!
              </p>
              <Button variant="light" size="lg" href="/posts" className="">
                Pelajari Selengkapnya
              </Button>
            </Col>
            {/* kanan Hero: Gambar */}
            <Col md="6">
              <img src={hero_img} alt="hero Image" className="img-fluid " />
            </Col>
          </Row>
        </Container>
      </div>

      {/* Popular Categories Section */}
      <Container className="my-5">
        <Row className="text-center mb-5">
          <Col>
            <h2 className="fw-bold">Kategori Terpopuler</h2>
            <p>Eksplor kategori yang menarik</p>
          </Col>
        </Row>
        <Row className="g-4 justify-content-center">
          {categories.map((category, index) => (
            <Col md="4" key={index}>
              <Card className="text-center shadow-sm category-card">
                <Card.Body>
                  <Card.Title className="fw-bold">{category}</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      <FooterClass />
    </div>
  );
};

export default Home;
