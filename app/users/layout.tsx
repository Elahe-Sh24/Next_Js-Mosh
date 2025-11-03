export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-blue-300 text-red-950 text-center py-4">
        Next.JS header
      </header>

      {children}

      <footer className="fixed bottom-0 left-0 w-full bg-green-300 text-pink-950 text-center py-4">
        Footer
      </footer>

    </>
  );
}
