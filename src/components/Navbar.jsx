function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800 z-50">

      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-xl font-bold text-cyan-400">
          Eshaal Khan
        </h1>


        <div className="hidden md:flex gap-6 text-gray-300">

          <a href="#about" className="hover:text-cyan-400">
            About
          </a>

          <a href="#skills" className="hover:text-cyan-400">
            Skills
          </a>

          <a href="#projects" className="hover:text-cyan-400">
            Projects
          </a>

          <a href="#experience" className="hover:text-cyan-400">
            Experience
          </a>

          <a href="#contact" className="hover:text-cyan-400">
            Contact
          </a>

        </div>

      </div>

    </nav>
  )
}

export default Navbar