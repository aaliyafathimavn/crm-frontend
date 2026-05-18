"use client";

import { useState } from "react";

export default function TagsPage() {

  const allTags = [
    "Marketing",
    "Sales",
    "Support",
    "Admin",
    "Finance",
    "Development",
    "HR",
    "Manager",
  ];

  // CONTACT TAGS

  const [contactSearch,
    setContactSearch] =
    useState("");

  const [selectedContactTags,
    setSelectedContactTags] =
    useState([]);

  // DEAL TAGS

  const [dealSearch,
    setDealSearch] =
    useState("");

  const [selectedDealTags,
    setSelectedDealTags] =
    useState([]);

  // FILTER CONTACT TAGS

  const filteredContactTags =
    allTags.filter(
      (tag) =>
        tag
          .toLowerCase()
          .includes(
            contactSearch.toLowerCase()
          ) &&
        !selectedContactTags.includes(
          tag
        )
    );

  // FILTER DEAL TAGS

  const filteredDealTags =
    allTags.filter(
      (tag) =>
        tag
          .toLowerCase()
          .includes(
            dealSearch.toLowerCase()
          ) &&
        !selectedDealTags.includes(
          tag
        )
    );

  // ADD CONTACT TAG

  function addContactTag(tag) {

    setSelectedContactTags([
      ...selectedContactTags,
      tag,
    ]);

    setContactSearch("");
  }

  // REMOVE CONTACT TAG

  function removeContactTag(tag) {

    setSelectedContactTags(
      selectedContactTags.filter(
        (t) => t !== tag
      )
    );
  }

  // ADD DEAL TAG

  function addDealTag(tag) {

    setSelectedDealTags([
      ...selectedDealTags,
      tag,
    ]);

    setDealSearch("");
  }

  // REMOVE DEAL TAG

  function removeDealTag(tag) {

    setSelectedDealTags(
      selectedDealTags.filter(
        (t) => t !== tag
      )
    );
  }

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-5xl mx-auto bg-white p-10 rounded-2xl shadow-xl">

        <h1 className="text-4xl font-bold mb-10">
          Tags Management
        </h1>

        {/* CONTACT TAGS */}

        <div className="mb-14">

          <h2 className="text-2xl font-semibold mb-5">
            Contact Tags
          </h2>

          {/* SELECTED CONTACT TAGS */}

          <div className="flex flex-wrap gap-3 mb-4">

            {selectedContactTags.map(
              (tag, index) => (

                <div
                  key={index}
                  className="bg-blue-600 text-white px-4 py-2 rounded-full flex items-center gap-2"
                >

                  <span>{tag}</span>

                  <button
                    onClick={() =>
                      removeContactTag(tag)
                    }
                  >
                    ×
                  </button>

                </div>

              )
            )}

          </div>

          {/* SEARCH */}

          <input
            type="text"
            placeholder="Search Contact Tags..."
            value={contactSearch}
            onChange={(e) =>
              setContactSearch(
                e.target.value
              )
            }
            className="w-full border p-4 rounded-lg"
          />

          {/* SUGGESTIONS */}

          {contactSearch && (

            <div className="border rounded-lg mt-2 overflow-hidden">

              {filteredContactTags.map(
                (tag, index) => (

                  <div
                    key={index}
                    onClick={() =>
                      addContactTag(tag)
                    }
                    className="p-4 hover:bg-gray-100 cursor-pointer border-b"
                  >
                    {tag}
                  </div>

                )
              )}

            </div>

          )}

        </div>

        {/* DEAL TAGS */}

        <div>

          <h2 className="text-2xl font-semibold mb-5">
            Deal Tags
          </h2>

          {/* SELECTED DEAL TAGS */}

          <div className="flex flex-wrap gap-3 mb-4">

            {selectedDealTags.map(
              (tag, index) => (

                <div
                  key={index}
                  className="bg-green-600 text-white px-4 py-2 rounded-full flex items-center gap-2"
                >

                  <span>{tag}</span>

                  <button
                    onClick={() =>
                      removeDealTag(tag)
                    }
                  >
                    ×
                  </button>

                </div>

              )
            )}

          </div>

          {/* SEARCH */}

          <input
            type="text"
            placeholder="Search Deal Tags..."
            value={dealSearch}
            onChange={(e) =>
              setDealSearch(
                e.target.value
              )
            }
            className="w-full border p-4 rounded-lg"
          />

          {/* SUGGESTIONS */}

          {dealSearch && (

            <div className="border rounded-lg mt-2 overflow-hidden">

              {filteredDealTags.map(
                (tag, index) => (

                  <div
                    key={index}
                    onClick={() =>
                      addDealTag(tag)
                    }
                    className="p-4 hover:bg-gray-100 cursor-pointer border-b"
                  >
                    {tag}
                  </div>

                )
              )}

            </div>

          )}

        </div>

      </div>

    </div>

  );
}
