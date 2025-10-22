export default async function Users() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const users = await res.json();

  return (
    <div className="text-orange-400 text-4xl">
      <h1>Users:</h1>

      {users.map(post => (
        <div key={post.id} className="mb-4">
          <p>ID: {post.id}</p>
          <p>Title: {post.title}</p>
          <p>Body: {post.body}</p>
        </div>
      ))}
    </div>
  );
}
