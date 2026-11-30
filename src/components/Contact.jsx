function Contact() {

  return (
    <section id="contact" className="py-20 px-6 bg-slate-950">

      <div className="max-w-4xl mx-auto text-center">


        <h2 className="text-4xl font-bold text-cyan-400 mb-8">
          Contact Me
        </h2>


        <p className="text-gray-300 text-lg mb-10">
          I'm looking for an entry-level remote role in DevOps, Linux or
          cloud support, QA automation or Python automation. If you're
          hiring or know of an opening, I'd love to hear from you.
        </p>



        <div className="flex flex-col md:flex-row justify-center gap-5">


          <a
            href="mailto:eshaalkhanto@gmail.com"
            className="
            px-6
            py-3
            bg-cyan-500
            text-black
            rounded-lg
            font-semibold
            hover:bg-cyan-400
            transition
            "
          >
            Email Me
          </a>



          <a
            href="https://www.linkedin.com/in/eshaalkhan-ai"
            target="_blank"
            rel="noreferrer"
            className="
            px-6
            py-3
            border
            border-cyan-400
            text-cyan-300
            rounded-lg
            hover:bg-cyan-500
            hover:text-black
            transition
            "
          >
            LinkedIn
          </a>



          <a
            href="https://github.com/Eshaal15"
            target="_blank"
            rel="noreferrer"
            className="
            px-6
            py-3
            border
            border-cyan-400
            text-cyan-300
            rounded-lg
            hover:bg-cyan-500
            hover:text-black
            transition
            "
          >
            GitHub
          </a>


        </div>


      </div>


    </section>
  )
}


export default Contact
