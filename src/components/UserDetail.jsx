import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Loader from "./Loader";

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`
    )
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  if (!user) return <Loader />;

  return (
    <div className="max-w-xl mx-auto p-6">
      <div className="card space-y-3">
        <h2 className="text-2xl font-bold">{user.name}</h2>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Phone:</b> {user.phone}</p>
        <p><b>Company:</b> {user.company?.name}</p>

        <Link to="/" className="btn btn-secondary inline-block">
          Back
        </Link>
      </div>
    </div>
  );
};

export default UserDetail;
