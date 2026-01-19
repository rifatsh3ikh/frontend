import { useEffect, useState } from "react";

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/feed/")
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  return (
    <div>
      <h1>Social Feed</h1>
      {posts.map(p => (
        <div key={p.id}>
          <strong>{p.author.username}</strong>
          <p>{p.content}</p>
        </div>
      ))}
    </div>
  );
}

export default App;

