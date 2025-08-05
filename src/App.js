import React, { useState } from "react";
function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      alert("Please enter a valid URL starting with http:// or https://");
      return;
    }
    const fakeShortUrl = `https://short.ly/${Math.random()
      .toString(36)
      .substring(7)}`;
    setShortUrl(fakeShortUrl);
  };

  return (
    <div>
      <h1>URL Shortener</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter URL to shorten"
          style={{ width: "300px", padding: "10px" }}
          required
        />
        <button
          type="submit"
          style={{ padding: "8px 16px", marginLeft: "10px" }}
        >
          Shorten
        </button>
      </form>
      {shortUrl && (
        <div style={{ marginTop: "20px" }}>
          <p>
            Shortened URL:{" "}
            <a href={shortUrl} target="_blank" rel="noopener noreferrer">
              {shortUrl}
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
export default App;
