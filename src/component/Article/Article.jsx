import { useState } from "react";

const Article = ({ post = [] }) => {
  const [search, setSearch] = useState("");
  const handleChangeSearch = (e) => {
    setSearch(e.target.value);
  };

  const filData = post.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      Cari artikel: <input type="text" onChange={handleChangeSearch} />
      <br />
      <small>
        Ditemukan {filData.length} data dengan pencarian kata <b>{search}</b>
      </small>
      {filData.map((post, index) => {
        return (
          <div key={index}>
            <h3>{post.title}</h3>
            <small>
              {post.author} - Date: {post.date}, tags: {post.tags}
            </small>
          </div>
        );
      })}
    </div>
  );
};

export default Article;
