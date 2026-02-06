import { useEffect, useState } from "react";
import Search from "../Search/Search";
import axios from "axios";
import { NavLink } from "react-router-dom";
import { Container } from "react-bootstrap";

// eslint-disable-next-line react/prop-types
const Article = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPost, setFilteredPost] = useState(posts);
  const [postTotal, setPostTotal] = useState(posts.length);

  const [authors, setAuthors] = useState([]);
  // useEffect(() => {
  //   // // ini sideffect: contoh untuk pengambilan data
  //   // console.log("komponen dipasang atau data berubah");

  //   // return () => {
  //   //   // /cleanup: membersihkan efek
  //   //   console.log("membersihkan efek");
  //   // };
  //   setFilteredPost(posts);
  //   setPostTotal(posts.length);
  // }, [filteredPost]);
  // efek berjalan jika data pada array berubah, jika array kosong
  // maka hanya berjalan sekali saat komponen ppertama kali dimuat(mount)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postsResponse = await axios.get(
          "https://jsonplaceholder.typicode.com/posts",
        );

        const usersResponse = await axios.get(
          "https://jsonplaceholder.typicode.com/Users",
        );
        console.log(postsResponse);

        setFilteredPost(postsResponse.data);
        setPostTotal(postsResponse.data.length);
        setPosts(postsResponse.data);

        setAuthors(usersResponse.data);

        // setFilteredPost(usersResponse.data);
        // setPosts(usersResponse.data.length);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchData();
  }, []);

  const onChangeSearch = (searchTerm) => {
    const filteredData = posts.filter((post) => {
      return post.title.toLowerCase().includes(searchTerm.toLowerCase());
    });
    setFilteredPost(filteredData);
    setPostTotal(filteredData.length);
  };

  return (
    <div className="d-flex min-vh-100 flex-column">
      <Container className="flex-fill">
        <Search totalPost={postTotal} onSearchChange={onChangeSearch} />
        {filteredPost.map((post, index) => {
          const author = authors.find((user) => user.id === post.userId);

          return (
            <div key={index}>
              <NavLink to={`/posts/${post.id}`}>
                <h3>{post.title}</h3>
              </NavLink>
              <small>
                Author: <b>{author ? author.name : "Unknow"}</b> {post.author} -
                Date: {post.date}, tags: {post.tags}
              </small>
            </div>
          );
        })}
      </Container>
    </div>
  );
};

export default Article;
