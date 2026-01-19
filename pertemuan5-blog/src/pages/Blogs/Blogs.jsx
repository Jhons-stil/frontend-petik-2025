import Article from "../../component/Article/Article";
import Navbar from "../../component/Navbar/Navbar";
import posts from "../../posts.json";
const Blog = () => {
  return (
    <div>
      <Navbar />
      <Article posts={posts} />
    </div>
  );
};

export default Blog;
