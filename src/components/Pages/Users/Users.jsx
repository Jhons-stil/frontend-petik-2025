import React, { useEffect, useState } from "react";
import { NavLink, useOutletContext } from "react-router-dom";
import axiosInstance from "../../../utils/axiosInstance";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();

  useEffect(() => {
    getUserCategories();
  }, []);

  const getUserCategories = async () => {
    try {
      const result = await axiosInstance.get(
        `${import.meta.env.VITE_API_URL}/users`,
      );
      setUsers(result.data.data);
      console.log(users);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredData = users.filter((item) => {
    return item.username?.toLowerCase().includes(search.toLowerCase());
  });

  const ITEM_PER_PAGE = 10;
  const totalPage = Math.ceil(filteredData.length / ITEM_PER_PAGE);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEM_PER_PAGE,
    currentPage * ITEM_PER_PAGE,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const handleDelete = async (uuid) => {
    const msg = window.confirm("Yakin ingin menghapus kategori ini?");

    if (!msg) return;
    try {
      await axiosInstance.delete(
        `${import.meta.env.VITE_API_URL}/users/${uuid}`,
      );
      getpesananCategories();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <div className="kategori-header">
        <h3>Daftar users</h3>
        <NavLink to="/dashboard/users/add">Tambah users</NavLink>
      </div>

      <div className="table-wrapper">
        <table border={1}>
          <thead>
            <tr>
              <th>No</th>
              <th>Gambar</th>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((users, index) => (
              <tr>
                <td>{(currentPage - 1) * ITEM_PER_PAGE + index + 1}</td>
                <td>
                  <img src={users.url} alt="gambar" width={120} />
                </td>
                <td>{users.username}</td>
                <td>{users.email}</td>
                <td>
                  <span
                    className={`badge role-${users.role?.toLowerCase().replace(/\s/g, "")}`}
                  >
                    {users.role}
                  </span>
                </td>
                <td>
                  <span
                    className={`badge role-${users.status?.toLowerCase().replace(/\s/g, "")}`}
                  >
                    {users.status}
                  </span>
                </td>

                <td>
                  <button>Edit</button>
                  <button onClick={() => handleDelete(users.uuid)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}

      {totalPage > 1 && (
        <div className="pagination">
          <button
            className="btn-page"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            &laquo; Prev
          </button>
          {Array.from({ length: totalPage }).map((_, i) => (
            <button
              className="btn-page"
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              disabled={currentPage === i + 1}
            >
              {i + 1}
            </button>
          ))}
          <button
            className="btn-page"
            disabled={currentPage === totalPage}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            &raquo; Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Users;
