export default function NotFound() {
  return (
    <div className="h-screen flex flex-col overflow-hidden items-center justify-center text-center bg-gray-300 text-gray-800">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-xl mb-6">Sorry, the page you’re looking for doesn’t exist.</p>
      <a
        href="/"
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
      >
        Go Home
      </a>
    </div>
  );
}
