// page 3

import { useEffect, useState } from "react";
import API from "../services/api";

function UserTable({ setSelectedUser, refresh, reloadUsers }) {
  const [users, setUsers] = useState([]);

  // showAll = false  -> sirf 4 users dikhenge
  // showAll = true   -> saare users dikhenge
  const [showAll, setShowAll] = useState(false);

  // Agar showAll false hai to array me se sirf pehle 4 users lo (slice),
  // warna poora users array use karo
  const visibleUsers = showAll ? users : users.slice(0, 4);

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
            visibleUsers.map((user, index) => (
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

      {/* Ye button sirf tab dikhega jab users 4 se zyada hon.
          Click karne par showAll toggle hota hai:
          - false se true  -> saare students dikhenge
          - true se false   -> wapas sirf 4 students */}
      {users.length > 4 && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button
            onClick={() => setShowAll(!showAll)}
            style={{
              background: "linear-gradient(135deg,#667eea,#764ba2)",
              padding: "12px 30px",
            }}
          >
            {showAll
              ? "Show Less"
              : `Show All Students (${users.length})`}
          </button>
        </div>
      )}
    </div>
  );
}

export default UserTable;