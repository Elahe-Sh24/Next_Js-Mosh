import Link from "next/link";

export default function Home() {
  return (
    <main className="text-center items-center justify-center text-red-500 text-5xl">
      <h1>Hello world</h1>
      <Link className="text-orange-300" href="/users">users</Link>

    </main>
  );
}
