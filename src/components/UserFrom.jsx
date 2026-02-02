import { useState, useEffect } from "react";

const UserForm = ({ onSubmit, selectedUser, onCancel }) => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (selectedUser) {
      setUser(selectedUser);
    }
  }, [selectedUser]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(user);
    setUser({ name: "", email: "", phone: "" });
  };

  return (
    <div className="card mb-6">
      <h2 className="text-xl font-bold mb-4">
        {selectedUser ? "Edit User" : "Add User"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="input"
          name="name"
          placeholder="Name"
          value={user.name}
          onChange={handleChange}
          required
        />

        <input
          className="input"
          name="email"
          type="email"
          placeholder="Email"
          value={user.email}
          onChange={handleChange}
          required
        />

        <input
          className="input"
          name="phone"
          placeholder="Phone"
          value={user.phone}
          onChange={handleChange}
          required
        />

        <div className="flex gap-3">
          <button className="btn btn-primary">
            {selectedUser ? "Update" : "Create"}
          </button>

          {selectedUser && (
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default UserForm;
