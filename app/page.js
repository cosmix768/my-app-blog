export default function Home() {
  return (
    <div className="flex min-h-0 flex-col flex-1 items-center justify-center bg-orange-100 text-black">
      <div className="flex items-center justify-between w-full px-4 bg-yellow-100">
        <div className="hover:transform transition duration-300 ease-in-out hover:scale-105">
          <a href="/" className="flex items-center  ">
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
            Community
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
        <div className="flex gap-1 m-4">
          <div className="flex flex-col justify-center p-2 bg-blue-200 ">
            <p className="flex justify-center text-shadow-lg/30 font-bold text-white">
              My Projects:
            </p>
            <div className="flex gap-1 justify-center">
              <div className="w-40 h-32 bg-amber-100">
                <div className="h-2/3 p-1">
                  <p className="text-shadow-lg/30 font-bold text-white">
                    Esp32
                  </p>
                </div>
                <div className="h-1/3 p-1">
                  <p p className="text-sm">
                    Creating IoT tools
                  </p>
                </div>
              </div>
              <div className="w-40 h-32 ">
                <div className="h-2/3 bg-amber-100 p-1">
                  <p className="text-shadow-lg/30 font-bold text-white">
                    Flutter
                  </p>
                </div>
                <div className="h-1/3 p-1">
                  <p className="text-sm">Creating mobile apps</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center col-auto p-5 bg-blue-200">
            <p className="flex justify-center">My Hobby: </p>
            <div className="flex gap-1 justify-center">
              <div className=" bg-amber-100"></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
