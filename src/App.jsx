import React, { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setUsername(e.target.value);
  };

  const handleSearch = async () => {
    if (!username.trim()) {
      setError("Please enter a GitHub username.");
      setUserData(null);
      return;
    }

    setError("");
    try {
      const res = await fetch(`https://api.github.com/users/${username}`);
      if (!res.ok) {
        throw new Error("User not found");
      }
      const data = await res.json();
      setUserData(data);
    } catch (err) {
      setError(err.message);
      setUserData(null);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div
      style={{
        fontFamily: "Arial",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          border: "1px solid #ccc",
          padding: "30px",
          borderRadius: "10px",
          minWidth: "300px",
          textAlign: "center",
        }}
      >
        <h1>GitHub User Finder</h1>
        <p>Search a GitHub username to see profile details.</p>

        <div style={{ margin: "20px 0" }}>
          <input
            type="text"
            name="username"
            placeholder="Enter GitHub username"
            value={username}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            style={{ padding: "5px", width: "200px" }}
          />
          <button
            onClick={handleSearch}
            style={{ marginLeft: "10px", padding: "5px 10px" }}
          >
            Search
          </button>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {userData && (
          <div style={{ textAlign: "left", marginTop: "20px" }}>
            <img
              src={userData.avatar_url}
              alt={userData.login}
              style={{ width: "100px", borderRadius: "50%" }}
            />
            <h2>{userData.name || userData.login}</h2>
            <p>
              <strong>Username:</strong> @{userData.login}
            </p>
            <p>
              <strong>Bio:</strong> {userData.bio || "No bio available"}
            </p>
            <p>
              <strong>Public Repos:</strong> {userData.public_repos}
            </p>
            <p>
              <strong>Followers:</strong> {userData.followers}
            </p>
            <p>
              <strong>Following:</strong> {userData.following}
            </p>
            <p>
              <strong>Location:</strong> {userData.location || "Not specified"}
            </p>
            <p>
              <strong>Profile:</strong>{" "}
              <a
                href={userData.html_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {userData.html_url}
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
