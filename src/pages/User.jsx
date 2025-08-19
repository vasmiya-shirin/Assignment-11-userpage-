import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function User() {
  const { userId } = useParams();
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((response) => {
        setUser(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, [userId]);

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">User Information</h1>
      <h2 className="text-lg">Name: {user.name}</h2>
      <h2 className="text-lg">Email: {user.email}</h2>
      <h3 className="text-lg">Phone: {user.phone}</h3>
    </div>
  );
}

export default User;
