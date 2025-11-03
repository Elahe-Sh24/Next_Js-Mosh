import Link from "next/link";

export default async function Users() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  return (
    <div>
      {users.map((person: any) => (
        <div key={person.id} className="mb-4">
          <Link href={`/users/${person.id}`} className="text-blue-500">
            Name: <span className="text-blue-200">{person.name}</span>
          </Link>
        </div>
      ))}
    </div>
  );
}
