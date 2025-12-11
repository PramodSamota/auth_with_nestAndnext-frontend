"use client";

import { useAuth } from "../../context/AuthContext";

export default function HomePage() {
  const { user, setUser } = useAuth();
  // console.log(user);
  async function logout() {
    await fetch("http://localhost:4000/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    setUser(null);
    window.location.href = "/signin";
  }

  return (
    <div className="max-w-md mx-auto mt-16 p-6 bg-white shadow rounded">
      <h1 className="text-3xl font-bold mb-4">Home</h1>

      {user ? (
        <>
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <button
            onClick={logout}
            className="mt-5 bg-red-600 text-white py-2 rounded"
          >
            Logout
          </button>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
