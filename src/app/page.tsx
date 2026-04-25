export default function Home() {
  return (
    <div>

      {/* 🔥 Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center"
      >
        <h1 className="text-5xl font-bold mb-4 animate-pulse">
          Hi, I'm a Developer 👋
        </h1>
        <p className="text-gray-400 mb-6">
          I build modern web applications using Next.js & Tailwind
        </p>
        <button className="bg-blue-600 px-6 py-2 rounded hover:bg-blue-700 transition">
          View Work
        </button>
      </section>

      {/* 💼 Projects Section */}
      <section
        id="projects"
        className="p-10 grid md:grid-cols-3 gap-6"
      >
        <div className="bg-gray-900 p-6 rounded shadow hover:scale-105 transition">
          <h2 className="text-xl font-bold">Project 1</h2>
          <p className="text-gray-400">E-commerce UI</p>
        </div>

        <div className="bg-gray-900 p-6 rounded shadow hover:scale-105 transition">
          <h2 className="text-xl font-bold">Project 2</h2>
          <p className="text-gray-400">Portfolio Website</p>
        </div>

        <div className="bg-gray-900 p-6 rounded shadow hover:scale-105 transition">
          <h2 className="text-xl font-bold">Project 3</h2>
          <p className="text-gray-400">Blog Platform</p>
        </div>
      </section>

      {/* 📩 Contact Section */}
      <section
        id="contact"
        className="p-10 text-center"
      >
        <h2 className="text-3xl font-bold mb-4">Contact Me</h2>

        <form className="max-w-md mx-auto flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-2 rounded bg-gray-800"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="p-2 rounded bg-gray-800"
          />

          <textarea
            placeholder="Message"
            className="p-2 rounded bg-gray-800"
          />

          <button className="bg-blue-600 p-2 rounded hover:bg-blue-700">
            Send Message
          </button>
        </form>
      </section>

    </div>
  );
}