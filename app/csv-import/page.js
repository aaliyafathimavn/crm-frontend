"use client";

import { useState } from "react";

export default function Page() {

  const [fileName, setFileName] =
    useState("");

  const [data, setData] =
    useState([]);

  const [step, setStep] =
    useState(1);

  const [mapping, setMapping] =
    useState({});

  // HANDLE FILE

  function handleFile(event) {

    const file =
      event.target.files[0];

    if (!file) return;

    setFileName(file.name);

    const reader =
      new FileReader();

    reader.onload = (e) => {

      const text =
        e.target.result;

      const rows =
        text
          .trim()
          .split("\n")
          .map((row) =>
            row.split(",")
          );

      setData(rows);

      setStep(2);
    };

    reader.readAsText(file);
  }

  // DELETE FILE

  function deleteFile() {

    setFileName("");

    setData([]);

    setMapping({});

    setStep(1);
  }

  // HANDLE COLUMN MAPPING

  function handleMapping(
    column,
    value
  ) {

    setMapping({
      ...mapping,
      [column]: value,
    });
  }

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-6xl mx-auto bg-white p-10 rounded-2xl shadow-xl">

        {/* TITLE */}

        <h1 className="text-4xl font-bold mb-10">
          CSV Import Wizard
        </h1>

        {/* STEP 1 UPLOAD */}

        {step === 1 && (

          <div className="border-2 border-dashed border-gray-400 rounded-2xl p-12 text-center">

            <input
              type="file"
              accept=".csv"
              id="csvUpload"
              className="hidden"
              onChange={handleFile}
            />

            <label
              htmlFor="csvUpload"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl cursor-pointer inline-block hover:bg-blue-700"
            >
              Upload CSV File
            </label>

            <p className="text-gray-500 mt-5">
              Only CSV files allowed
            </p>

          </div>

        )}

        {/* STEP 2 PREVIEW */}

        {step === 2 && (

          <div>

            <div className="flex justify-between items-center mb-8">

              <h2 className="text-2xl font-bold">
                CSV Preview
              </h2>

              <button
                onClick={deleteFile}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
              >
                Delete
              </button>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full border-collapse">

                <tbody>

                  {data.map((row, i) => (

                    <tr
                      key={i}
                      className={
                        i === 0
                          ? "bg-gray-200 font-bold"
                          : ""
                      }
                    >

                      {row.map((cell, j) => (

                        <td
                          key={j}
                          className="border p-4"
                        >
                          {cell}
                        </td>

                      ))}

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

            <button
              onClick={() =>
                setStep(3)
              }
              className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-8 hover:bg-blue-700"
            >
              Next: Column Mapping
            </button>

          </div>

        )}

        {/* STEP 3 COLUMN MAPPING */}

        {step === 3 && (

          <div>

            <h2 className="text-2xl font-bold mb-8">
              Column Mapping
            </h2>

            <div className="space-y-5">

              {data[0]?.map(
                (column, index) => (

                  <div
                    key={index}
                    className="flex justify-between items-center border p-5 rounded-xl"
                  >

                    <p className="font-semibold">
                      {column}
                    </p>

                    <select
                      value={
                        mapping[column] || ""
                      }

                      onChange={(e) =>
                        handleMapping(
                          column,
                          e.target.value
                        )
                      }

                      className="border p-3 rounded-lg"
                    >

                      <option value="">
                        Select Field
                      </option>

                      <option value="Name">
                        Name
                      </option>

                      <option value="Email">
                        Email
                      </option>

                      <option value="Phone">
                        Phone
                      </option>

                      <option value="Company">
                        Company
                      </option>

                    </select>

                  </div>

                )
              )}

            </div>

            <div className="flex gap-4 mt-10">

              <button
                onClick={() =>
                  setStep(2)
                }
                className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600"
              >
                Back
              </button>

              <button
                onClick={() =>
                  setStep(4)
                }
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
              >
                Confirm Mapping
              </button>

            </div>

          </div>

        )}

        {/* STEP 4 SUCCESS */}

        {step === 4 && (

          <div className="text-center">

            <h2 className="text-3xl font-bold text-green-600 mb-6">

              Import Successful

            </h2>

            <p className="text-gray-600 mb-8">

              CSV data imported successfully.

            </p>

            <div className="flex justify-center gap-4 flex-wrap">

              <button
                onClick={() => {
                  setMapping({});
                  setStep(2);
                }}

                className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600"
              >
                Preview Again
              </button>

              <button
                onClick={() =>
                  setStep(3)
                }

                className="bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600"
              >
                Column Mapping
              </button>

              <button
                onClick={deleteFile}

                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                Import Another File
              </button>

            </div>

          </div>

        )}

      </div>

    </div>

  );
}