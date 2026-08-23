function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">

      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}

        <h1 className="text-xl font-bold text-cyan-400">
          Eshaal Khan
        </h1>

        {/* Navigation */}

        <div className="flex gap-5 text-gray-300 text-sm md:text-base">

          <a
            href="#about"
            className="hover:text-cyan-400 transition"
          >
            About
          </a>

          <a
            href="#skills"
            className="hover:text-cyan-400 transition"
          >
            Skills
          </a>

          <a
            href="#projects"
            className="hover:text-cyan-400 transition"
          >
            Projects
          </a>

          <a
            href="#experience"
            className="hover:text-cyan-400 transition"
          >
            Experience
          </a>

          <a
            href="#education"
            className="hover:text-cyan-400 transition"
          >
            Education
          </a>

          <a
            href="#certifications"
            className="hover:text-cyan-400 transition"
          >
            Certifications
          </a>

          <a
            href="#contact"
            className="hover:text-cyan-400 transition"
          >
            Contact
          </a>

        </div>

        {/* Resume */}

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="
            bg-cyan-500
            text-black
            px-4
            py-2
            rounded-lg
            font-semibold
            text-sm
            hover:bg-cyan-400
            transition
          "
        >
          Resume
        </a>

      </div>

    </nav>
  );
}

export default Navbar;
