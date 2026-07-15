// page 2
import { useState, useEffect } from "react";
import API from "../services/api";
function UserForm({
  selectedUser,
  setSelectedUser,
  reloadUsers,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Edit button click hone par form fill hoga
  useEffect(() => {
    if (selectedUser) {
      setFormData({
        name: selectedUser.name,
        email: selectedUser.email,
        password: selectedUser.password,
      });
    }
  }, [selectedUser]);

  // Input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Register / Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedUser) {
        // UPDATE
        const res = await API.put(
          `/users/${selectedUser._id}`,
          formData
        );

        alert(res.data.message);
      } else {
        // REGISTER
        const res = await API.post(
          "/register",
          formData
        );

        alert(res.data.message);
      }

      // Clear Form
      setFormData({
        name: "",
        email: "",
        password: "",
      });

      // Exit Edit Mode
      setSelectedUser(null);

      // Refresh Table
      reloadUsers();

    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  // Cancel Edit
  const cancelEdit = () => {
    setSelectedUser(null);

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={handleChange}
      />

      

      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        value={formData.password}
        onChange={handleChange}
      />

      

      <button type="submit">
        {selectedUser ? "Update User" : "Register User"}
      </button>

      {selectedUser && (
        <button
          type="button"
          onClick={cancelEdit}
          style={{ marginLeft: "10px" }}
        >
          Cancel
        </button>
      )}

    </form>
  );
}

export default UserForm;