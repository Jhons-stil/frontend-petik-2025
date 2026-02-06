import { Container } from "react-bootstrap";
import FooterClass from "../../component/MyFooter/MyFooter";
import MyNavbar from "../../component/MyNavbar/MyNavbar";

const About = () => {
  return (
    <div className="d-flex min-vh-100 flex-column">
      <MyNavbar />
      <Container className="flex-fill">
        <h1>About PeTIK Blog</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse fugiat
          nostrum commodi harum. Fugit sit nobis fugiat accusamus ad odio
          repellat ea aut, explicabo repudiandae nam iste. Eligendi, doloremque.
          Iste!
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum deleniti
          ad aliquam? Accusantium, amet harum, repellendus placeat a, ut rem
          corporis veritatis autem voluptatem ipsa perspiciatis dolor explicabo
          dolores id!
        </p>
      </Container>
      <FooterClass />
    </div>
  );
};

export default About;
