import { useEffect, useState } from "react";
import ResultCards from "./ResultCards";
import axios from "axios"

function SearchResults() {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    async function getResults(search) {

        const response = await axios.get(
          `http://localhost:4001/trips?keywords=${search}`
        );
        setResults(response.data.data);
    }

    getResults(search);
  }, [search]);

  const handleTagClick = (tag) => {
    // Split current search into keywords
    const keywords = search.trim().split(/\s+/).filter(Boolean);
    
    // Check if tag already exists in search
    if (!keywords.includes(tag)) {
      // Add tag to search with space if search is not empty
      const newSearch = search.trim() ? `${search.trim()} ${tag}` : tag;
      setSearch(newSearch);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="mb-10 text-center text-4xl font-bold text-sky-500 md:text-5xl">
          เที่ยวไหนดี
        </h1>

        {/* Search */}
        <div className="mx-auto max-w-3xl">
          <label className="block text-left text-gray-600">ค้นหาที่เที่ยว</label>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="หาที่เที่ยวแล้วไปกัน ..."
            className="mt-1 w-full py-2 text-center outline-none placeholder:text-gray-400 focus:border-sky-500"
          />
        </div>

        <div className="my-8 border-b border-gray-200" />

        {/* Travel Cards */}
        <div className="flex flex-col gap-10">
          {results.map((result) => (
            <ResultCards
              key={result.eid}
              title={result.title}
              url={result.url}
              description={result.description}
              photos={result.photos}
              tags={result.tags}
              onTagClick={handleTagClick}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default SearchResults;
