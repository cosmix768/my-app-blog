export default function Home() {
  return (
    <div className="flex min-h-0 flex-col flex-1 items-center justify-center bg-orange-100 text-black">
      <div className="flex items-center justify-between w-full px-4 bg-yellow-100">
        <div className="">
          <a href="/" className="flex items-center ">
            <span className="hover:translate-y-0.5 ">👾</span>
            <span className="hover:translate-y-0.5 ">M</span>
            <span className="hover:translate-y-0.5 mr-1">y</span>
            <span className="hover:translate-y-0.5 ">B</span>
            <span className="hover:translate-y-0.5 ">l</span>
            <span className="hover:translate-y-0.5 ">o</span>
            <span className="hover:translate-y-0.5 ">g</span>
          </a>
        </div>
        <nav className="flex">
          <a
            href="/about"
            className="p-2 hover:underline transform transition duration-300 ease-in-out hover:scale-105"
          >
            About
          </a>
          <a
            href="/comunity"
            className="p-2 hover:underline transform transition duration-300 ease-in-out hover:scale-105"
          >
            Comunity
          </a>
          <a
            href="/suggestions"
            className="p-2 hover:underline transform transition duration-300 ease-in-out hover:scale-105"
          >
            Suggestions
          </a>
        </nav>
      </div>
      <main className="flex flex-1 w-full max-w-5xl flex-col items-center justify-between py-32 px-16  bg-white">
        <div>
          <h1 className="text-6xl font-bold mb-4">Welcome to My Blog</h1>
          <p className="text-lg text-gray-700 mb-8">
            This is a simple blog built with Next.js and Tailwind CSS.
          </p>
          <a
            href="/posts"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300"
          >
            View Posts
          </a>
        </div>
        
      </main>
    </div>
  );
}
