import { useState } from "react";

const Search = ({ totalPost, onSearchChange }) => {
  const [search, setSearch] = useState("Keyword");

  const handleChangeSearch = (e) => {
    const keyword = e.target.value.toLowerCase();
    setSearch(keyword);

    onSearchChange(keyword);
  };
  return (
    <div className="pt-3">
      Cari artikel : <input type="text" onChange={handleChangeSearch} />
      <br />
      <small>
        Ditemukan <b>{totalPost}</b> data dengan pencarian kata <b>{search}</b>
      </small>
    </div>
  );
};

export default Search;
