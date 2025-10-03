import React, { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setUsername(e.target.value);
  };

  const handleSearch = async () => {
    if (!username) {
      setError("Please enter a username");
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

  return (
    <div style={{ fontFamily: "Arial", textAlign: "center", marginTop: "30px" }}>
      <h1>GitHub User Details</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="username"
          placeholder="Enter GitHub username"
          value={username}
          onChange={handleChange}
        />
        <button onClick={handleSearch} style={{ marginLeft: "10px" }}>
          Search
        </button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {userData && (
        <div style={{ display: "inline-block", textAlign: "left", marginTop: "20px", border: "1px solid #ccc", padding: "20px", borderRadius: "8px" }}>
          <img
            src={userData.avatar_url}
            alt={userData.login}
            style={{ width: "100px", borderRadius: "50%" }}
          />
          <h2>{userData.name || userData.login}</h2>
          <p><strong>Username:</strong> {userData.login}</p>
          <p><strong>Bio:</strong> {userData.bio || "No bio available"}</p>
          <p><strong>Public Repos:</strong> {userData.public_repos}</p>
          <p><strong>Followers:</strong> {userData.followers}</p>
          <p><strong>Following:</strong> {userData.following}</p>
          <p><strong>Location:</strong> {userData.location || "Not specified"}</p>
          <p>
            <strong>Profile:</strong>{" "}
            <a href={userData.html_url} target="_blank" rel="noopener noreferrer">
              {userData.html_url}
            </a>
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
