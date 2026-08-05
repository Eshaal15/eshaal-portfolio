function Contact() {
  return (
    <section id="contact" className="py-20 px-6">

      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-4xl font-bold text-cyan-400 mb-8">
          Contact
        </h2>

        <p className="text-gray-300 text-lg mb-8">
          I am open to opportunities in AI Engineering, AIOps,
          Machine Learning, MLOps, Cloud Engineering, and Platform Engineering.
        </p>


        <div className="flex flex-wrap justify-center gap-5">

          <a
            href="mailto:eshaalkhanto@gmail.com"
            className="px-6 py-3 bg-cyan-500 text-black rounded-lg"
          >
            Email
          </a>


          <a
            href="https://github.com/Eshaal15"
            target="_blank"
            className="px-6 py-3 border border-cyan-400 text-cyan-300 rounded-lg"
          >
            GitHub
          </a>


          <a
            href="https://www.linkedin.com/in/eshaalkhan-ai"
            target="_blank"
            className="px-6 py-3 border border-cyan-400 text-cyan-300 rounded-lg"
          >
            LinkedIn
          </a>

        </div>

      </div>

    </section>
  )
}

export default Contact