// page 3

import { useEffect, useState } from "react";
import API from "../services/api";

function UserTable({ setSelectedUser, refresh, reloadUsers }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers();
  }, [refresh]);

  // Get All Users
  const getUsers = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || error.message);
    }
  };

  // Delete User
  const deleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      const res = await API.delete(`/users/${id}`);

      alert(res.data.message);

      reloadUsers();
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  // Edit User
  const editUser = (user) => {
    setSelectedUser(user);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>All Users</h2>

      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        width="100%"
      >
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Password</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="6" align="center">
                No Users Found
              </td>
            </tr>
          ) : (
            users.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>

                <td>{user.name}</td>

                <td>{user.email}</td>

                <td>{user.password}</td>

                <td>
                  {new Date(user.createdAt).toLocaleString()}
                </td>

                <td>
                  <button
                    onClick={() => editUser(user)}
                    style={{ marginRight: "10px" }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteUser(user._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;