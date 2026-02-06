import { useParams } from "react-router-dom";
import MyNavbar from "../../component/MyNavbar/MyNavbar";
import { useEffect, useState } from "react";
import axios from "axios";
import FooterClass from "../../component/MyFooter/MyFooter";

const DetailBlog = () => {
  const [post, setPost] = useState("");
  const [comments, setComments] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postsResponse = await axios.get(
          `https://jsonplaceholder.typicode.com/posts/${id}`,
        );

        const commentResponse = await axios.get(
          `https://jsonplaceholder.typicode.com/comments`,
        );

        setPost(postsResponse.data);
        setComments(commentResponse.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, [id]);
  return (
    <div>
      <MyNavbar />
      <h1>Detail Blog</h1>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
      <hr />
      <h4>Komentar</h4>
      {comments
        .filter((comment) => comment.postId === Number(id))
        .map((comment) => (
          <div
            key={comment.id}
            style={{ border: "1px solid grey", margin: "6px", padding: "6px" }}
          >
            <b>{comment.name}</b>
            <p>{comment.email}</p>
            <p>{comment.body}</p>
          </div>
        ))}
      {/* <p>{comments.body}</p> */}
      <FooterClass />
    </div>
  );
};

export default DetailBlog;
