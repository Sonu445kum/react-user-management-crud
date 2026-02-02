import { useEffect, useState } from "react";
import UserForm from "./UserFrom"
import Loader from "./Loader";
import { Link } from "react-router-dom";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    setUsers(data);
    setLoading(false);
  };

  const addOrUpdateUser = async (user) => {
    if (user.id) {
      await fetch(
        `https://jsonplaceholder.typicode.com/users/${user.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(user),
        }
      );

      setUsers(users.map(u => (u.id === user.id ? user : u)));
      setSelectedUser(null);
    } else {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/users",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(user),
        }
      );
      const data = await res.json();
      setUsers([...users, data]);
    }
  };

  const deleteUser = async (id) => {
    await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`,
      { method: "DELETE" }
    );
    setUsers(users.filter(user => user.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <UserForm
        onSubmit={addOrUpdateUser}
        selectedUser={selectedUser}
        onCancel={() => setSelectedUser(null)}
      />

      {loading ? (
        <Loader />
      ) : (
        <div className="overflow-x-auto card">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map(user => (
                <tr key={user.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">
                    <Link
                      to={`/users/${user.id}`}
                      className="text-blue-600 font-medium"
                    >
                      {user.name}
                    </Link>
                  </td>
                  <td className="p-3">{user.email}</td>
                  <td className="p-3">{user.phone}</td>
                  <td className="p-3 space-x-2">
                    <button
                      className="btn btn-primary"
                      onClick={() => setSelectedUser(user)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => deleteUser(user.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserList;
