"use client";
import { useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [sort, setSort] = useState("");
  const [results, setResults] = useState<any[]>([]);

  const handleSearch = () => {
    // Build query string
    let url = "https://JamesHamilton.pythonanywhere.com/project3/aptsearch?";
    if (search) url += "search=" + encodeURIComponent(search) + "&";
    if (bedrooms) url += "bedrooms=" + encodeURIComponent(bedrooms) + "&";
    if (sort) url += "sort=" + encodeURIComponent(sort);

    const xhr = new XMLHttpRequest();
    xhr.open("GET", url);
    xhr.onload = function () {
      if (xhr.status === 200) {
        try {
          const response = JSON.parse(xhr.responseText);
          setResults(response.results);
        } catch (err) {
          console.error("Invalid JSON:", err);
        }
      } else {
        console.error("Request failed:", xhr.status);
      }
    };
    xhr.onerror = function () {
      console.error("Network error");
    };
    xhr.send();
  };

  return (
    <main className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">James' List</h1>

      <div className="flex flex-wrap gap-3 mb-5">
        <input
          type="text"
          placeholder="Search description or title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full sm:w-auto"
        />

        <select
          value={bedrooms}
          onChange={(e) => setBedrooms(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Any</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">None</option>
          <option value="asc">Price Ascending</option>
          <option value="desc">Price Descending</option>
        </select>

        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Search
        </button>
      </div>

      <div>
        {results.length === 0 && <p>No apartments found.</p>}
        {results.map((apt, i) => (
          <div key={i} className="border p-3 mb-3 rounded">
            <h2 className="font-semibold">{apt.title}</h2>
            <p>{apt.description}</p>
            <p>{apt.bedrooms} Bedrooms</p>
            <p>${apt.rent}/month</p>
          </div>
        ))}
      </div>
    </main>
  );
}
