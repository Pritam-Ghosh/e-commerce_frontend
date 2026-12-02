"use client";

import { useEffect, useState } from "react";
import { api, ENDPOINT } from "../../../../lib/api";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const resp = await api.get(ENDPOINT.allUsers);

      console.log("Users:", resp.data);

      setUsers(resp.data.users || []);
    } catch (err) {
      console.log(
        "User API Error:",
        err.response?.data || err.message
      );
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">
          Customers
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage all registered customers.
        </p>
      </div>

      <div className="rounded-xl border bg-white p-5">
        <p className="text-sm text-gray-500">
          Total customers: {users.length}
        </p>

        {users.map((user) => (
          <div
            key={user._id}
            className="border-b py-4"
          >
            <h3 className="font-medium">{user.name}</h3>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        ))}

        {users.length === 0 && (
          <p className="mt-5 text-sm text-gray-500">
            No customers found.
          </p>
        )}
      </div>
    </div>
  );
}