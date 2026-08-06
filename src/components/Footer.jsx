function Footer() {

  return (
    <footer className="border-t border-slate-800 py-10 px-6 bg-slate-950">

      <div className="max-w-6xl mx-auto text-center">


        <h3 className="text-2xl font-bold text-white">
          Eshaal Khan
        </h3>


        <p className="text-cyan-400 mt-2">
          AI & AIOps Engineer
        </p>


        <p className="text-gray-400 mt-4">
          Artificial Intelligence • Machine Learning • Cloud Computing • DevOps
        </p>



        <div className="flex justify-center gap-6 mt-6">


          <a
            href="https://www.linkedin.com/in/eshaalkhan-ai"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-cyan-400 transition"
          >
            LinkedIn
          </a>



          <a
            href="https://github.com/Eshaal15"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-cyan-400 transition"
          >
            GitHub
          </a>



          <a
            href="mailto:eshaalkhanto@gmail.com"
            className="text-gray-400 hover:text-cyan-400 transition"
          >
            Email
          </a>


        </div>



        <p className="text-gray-500 text-sm mt-8">
          © {new Date().getFullYear()} Eshaal Khan. All rights reserved.
        </p>


      </div>


    </footer>
  )
}


export default Footer