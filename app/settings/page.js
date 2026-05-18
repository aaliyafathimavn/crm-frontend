"use client";

import { useState } from "react";

export default function SettingsPage() {

  const [name, setName] =
    useState("Aaliya");

  const [email, setEmail] =
    useState("aaliya@gmail.com");

  const [password, setPassword] =
    useState("");

  const [confirmPassword,
    setConfirmPassword] =
    useState("");

  const [darkMode, setDarkMode] =
    useState(false);

  const [emailNotify,
    setEmailNotify] =
    useState(true);

  const [smsNotify,
    setSmsNotify] =
    useState(false);

  function saveSettings() {

    if (password !== confirmPassword) {

      alert(
        "Password and Confirm Password do not match"
      );

      return;
    }

    alert(
      "Settings Saved Successfully"
    );
  }

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow-xl">

        <h1 className="text-4xl font-bold mb-10">
          Settings
        </h1>

        {/* Profile */}

        <div className="mb-10">

          <h2 className="text-2xl font-semibold mb-5">
            Profile Information
          </h2>

          <div className="space-y-4">

            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="w-full border p-4 rounded-lg"
            />

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full border p-4 rounded-lg"
            />

          </div>

        </div>

        {/* Password */}

        <div className="mb-10">

          <h2 className="text-2xl font-semibold mb-5">
            Change Password
          </h2>

          <div className="space-y-4">

            <input
              type="password"
              placeholder="Enter New Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full border p-4 rounded-lg"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(
                  e.target.value
                )
              }
              className="w-full border p-4 rounded-lg"
            />

          </div>

        </div>

        {/* Preferences */}

        <div className="mb-10">

          <h2 className="text-2xl font-semibold mb-5">
            Preferences
          </h2>

          <div className="space-y-5">

            <div className="flex justify-between items-center border p-4 rounded-lg">

              <span>
                Enable Dark Mode
              </span>

              <input
                type="checkbox"
                checked={darkMode}
                onChange={() =>
                  setDarkMode(!darkMode)
                }
              />

            </div>

            <div className="flex justify-between items-center border p-4 rounded-lg">

              <span>
                Email Notifications
              </span>

              <input
                type="checkbox"
                checked={emailNotify}
                onChange={() =>
                  setEmailNotify(
                    !emailNotify
                  )
                }
              />

            </div>

            <div className="flex justify-between items-center border p-4 rounded-lg">

              <span>
                SMS Notifications
              </span>

              <input
                type="checkbox"
                checked={smsNotify}
                onChange={() =>
                  setSmsNotify(
                    !smsNotify
                  )
                }
              />

            </div>

          </div>

        </div>

        {/* Save */}

        <button
          onClick={saveSettings}
          className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700"
        >
          Save Settings
        </button>

      </div>

    </div>

  );
}