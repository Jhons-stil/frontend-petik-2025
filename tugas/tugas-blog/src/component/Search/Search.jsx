import { useState } from "react";

const Search = ({ onSearchChange }) => {
  const [search, setSearch] = useState("");

  const handleChangeSearch = (e) => {
    const keyword = e.target.value.toLowerCase();
    setSearch(keyword);
    onSearchChange(keyword);
  };
  return (
    <>
      <h1 className="daftarBuku">Daftar Buku :</h1>
      <div className="cari">
        <input
          type="text"
          placeholder="Cari Buku..."
          onChange={handleChangeSearch}
        />
       
        
      </div>
    </>
  );
};

export default Search;
