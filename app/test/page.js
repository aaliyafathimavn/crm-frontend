"use client";

import { useState } from "react";

export default function UsersPage() {

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Aaliya",
      email: "aaliya@gmail.com",
      role: "Admin",
      status: "Active",
    },

    {
      id: 2,
      name: "Rahul",
      email: "rahul@gmail.com",
      role: "Manager",
      status: "Active",
    },
  ]);

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [role, setRole] =
    useState("User");

  function inviteUser() {

    if (
      name === "" ||
      email === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      role,
      status: "Active",
    };

    setUsers([
      ...users,
      newUser,
    ]);

    setName("");
    setEmail("");
    setRole("User");

    alert("User Invited Successfully");
  }

  function changeRole(id) {

    const updatedUsers =
      users.map((user) => {

        if (user.id === id) {

          return {
            ...user,
            role:
              user.role === "User"
                ? "Manager"
                : user.role === "Manager"
                ? "Admin"
                : "User",
          };
        }

        return user;
      });

    setUsers(updatedUsers);
  }

  function deactivateUser(id) {

    const updatedUsers =
      users.map((user) => {

        if (user.id === id) {

          return {
            ...user,
            status:
              user.status === "Active"
                ? "Deactivated"
                : "Active",
          };
        }

        return user;
      });

    setUsers(updatedUsers);
  }

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-6xl mx-auto bg-white p-10 rounded-2xl shadow-xl">

        <h1 className="text-4xl font-bold mb-10">
          User Management
        </h1>

        {/* Invite User */}

        <div className="grid md:grid-cols-4 gap-4 mb-10">

          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="border p-4 rounded-lg"
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="border p-4 rounded-lg"
          />

          <select
            value={role}
            onChange={(e) =>
              setRole(e.target.value)
            }
            className="border p-4 rounded-lg"
          >

            <option>User</option>
            <option>Manager</option>
            <option>Admin</option>

          </select>

          <button
            onClick={inviteUser}
            className="bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Invite User
          </button>

        </div>

        {/* Users Table */}

        <div className="overflow-x-auto">

          <table className="w-full border-collapse">

            <thead>

              <tr className="bg-gray-200">

                <th className="p-4 border">
                  Name
                </th>

                <th className="p-4 border">
                  Email
                </th>

                <th className="p-4 border">
                  Role
                </th>

                <th className="p-4 border">
                  Status
                </th>

                <th className="p-4 border">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {users.map((user) => (

                <tr
                  key={user.id}
                  className="text-center"
                >

                  <td className="p-4 border">
                    {user.name}
                  </td>

                  <td className="p-4 border">
                    {user.email}
                  </td>

                  <td className="p-4 border">
                    {user.role}
                  </td>

                  <td className="p-4 border">

                    <span
                      className={
                        user.status === "Active"
                          ? "text-green-600 font-semibold"
                          : "text-red-600 font-semibold"
                      }
                    >
                      {user.status}
                    </span>

                  </td>

                  <td className="p-4 border">

                    <div className="flex justify-center gap-3">

                      <button
                        onClick={() =>
                          changeRole(user.id)
                        }
                        className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
                      >
                        Change Role
                      </button>

                      <button
                        onClick={() =>
                          deactivateUser(user.id)
                        }
                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                      >
                        {user.status === "Active"
                          ? "Deactivate"
                          : "Activate"}
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}