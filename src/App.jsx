import { useEffect, useState } from 'react';

function AppOld() {
  const [value, setValue] = useState(false);

  useEffect(() => {
    console.log('logging useEffect');
  }, [value, 'gggh', false]);

  return (
    <>
      Data
      <button onClick={() => setValue(!value)}>Run Effect</button>
    </>
  );
}

function App() {
  const [posts, setPost] = useState([]);

  useEffect(() => {
    getPost().then((data) => {
      setPost(data);
    });
  }, []);

  async function getPost() {
    const data = await fetch('https://jsonplaceholder.typicode.com/posts');

    return await data.json();
  }

  return (
    <>
      <h1>My Feed</h1>

      <ul>
        {posts.map((value, index) => (
          <div key={value.id}>
            <p>Title: {value.title}</p>
            <p>Content: {value.body}</p>
          </div>
        ))}
      </ul>
    </>
  );
}

export default App;
