import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home/Home.jsx";
import Blog from "./pages/Blogs/Blogs.jsx";
import DetailBlog from "./pages/DetailBlog/DetailBlog.jsx";
import About from "./pages/About/About.jsx";
import ErrorPage from "./component/ErrorPage/ErrorPage.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import News from "./pages/News/News.jsx";
import MyNavbar from "./component/MyNavbar/MyNavbar.jsx";
import FooterClass from "./component/MyFooter/MyFooter.jsx";

function App() {
  return (
    <>
      <MyNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Blog />} />
        <Route path="/posts/:id" element={<DetailBlog />} />
        <Route path="/about" element={<About />} />
        <Route path="/news" element={<News />} />
        <Route path="/news/:portal/:index" element={<News />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
      <FooterClass />
    </>
  );
}

export default App;
