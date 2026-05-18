"use client";

import React, { useState } from "react";

export default function UsersPage() {

  // USERS STATE

  const [users, setUsers] =
    useState([]);

  // FORM STATES

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [role, setRole] =
    useState("User");

  // ADD USER

  const inviteUser = () => {

    // EMPTY VALIDATION

    if (
      name.trim() === "" ||
      email.trim() === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    // EMAIL VALIDATION

    if (!email.includes("@")) {
      alert("@ is missing in email");
      return;
    }

    if (!email.includes(".com")) {
      alert(".com is missing");
      return;
    }

    // NEW USER

    const newUser = {
      id: Date.now(),
      name: name,
      email: email,
      role: role,
      status: "Active",
    };

    // SAVE USER

    setUsers((prevUsers) => [
      ...prevUsers,
      newUser,
    ]);

    // RESET FORM

    setName("");
    setEmail("");
    setRole("User");
  };

  // CHANGE ROLE

  const changeRole = (id) => {

    const updatedUsers =
      users.map((user) => {

        if (user.id === id) {

          let newRole = "User";

          if (user.role === "User") {
            newRole = "Manager";
          }

          else if (
            user.role === "Manager"
          ) {
            newRole = "Admin";
          }

          else {
            newRole = "User";
          }

          return {
            ...user,
            role: newRole,
          };
        }

        return user;
      });

    setUsers(updatedUsers);
  };

  // ACTIVATE / DEACTIVATE

  const toggleStatus = (id) => {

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
  };

  // DELETE USER

  const deleteUser = (id) => {

    const filteredUsers =
      users.filter(
        (user) => user.id !== id
      );

    setUsers(filteredUsers);
  };

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-6xl mx-auto bg-white p-10 rounded-2xl shadow-xl">

        <h1 className="text-4xl font-bold mb-10">
          User Management
        </h1>

        {/* ADD USER FORM */}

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
            Add User
          </button>

        </div>

        {/* EMPTY STATE */}

        {users.length === 0 && (

          <div className="bg-gray-100 p-10 rounded-xl text-center text-gray-500 text-lg">

            No users added yet

          </div>

        )}

        {/* USERS TABLE */}

        {users.length > 0 && (

          <div className="overflow-x-auto">

            <table className="w-full border-collapse">

              <thead>

                <tr className="bg-gray-200">

                  <th className="border p-4">
                    Name
                  </th>

                  <th className="border p-4">
                    Email
                  </th>

                  <th className="border p-4">
                    Role
                  </th>

                  <th className="border p-4">
                    Status
                  </th>

                  <th className="border p-4">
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

                    <td className="border p-4">
                      {user.name}
                    </td>

                    <td className="border p-4">
                      {user.email}
                    </td>

                    <td className="border p-4">
                      {user.role}
                    </td>

                    <td className="border p-4">

                      <span
                        className={
                          user.status === "Active"
                            ? "text-green-600 font-bold"
                            : "text-red-600 font-bold"
                        }
                      >
                        {user.status}
                      </span>

                    </td>

                    <td className="border p-4">

                      <div className="flex justify-center gap-2 flex-wrap">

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
                            toggleStatus(user.id)
                          }
                          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                        >
                          {user.status === "Active"
                            ? "Deactivate"
                            : "Activate"}
                        </button>

                        <button
                          onClick={() =>
                            deleteUser(user.id)
                          }
                          className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-black"
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>

  );
}