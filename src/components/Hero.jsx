import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="text-cyan-400 text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold text-white">
            Eshaal Khan
          </h1>

          <h2 className="text-3xl mt-5 text-cyan-400">
            Junior DevOps Engineer | AIOps
          </h2>

          <p className="mt-8 text-gray-300 leading-8 text-lg">
            I'm a junior DevOps and AIOps candidate with hands-on training
            in Linux, Python, Docker, Kubernetes and monitoring. I built an
            AIOps monitoring project and I'm looking for an entry-level
            remote role.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">

            {/* View My Work */}

            <a
              href="#projects"
              className="
                bg-cyan-500
                hover:bg-cyan-400
                text-black
                px-7
                py-3
                rounded-lg
                font-semibold
                transition
              "
            >
              View My Work
            </a>

            {/* GitHub */}

            <a
              href="https://github.com/Eshaal15"
              target="_blank"
              rel="noreferrer"
              className="
                border
                border-cyan-400
                text-cyan-300
                hover:bg-cyan-500
                hover:text-black
                px-7
                py-3
                rounded-lg
                transition
              "
            >
              GitHub
            </a>

            {/* LinkedIn */}

            <a
              href="https://www.linkedin.com/in/eshaalkhan-ai"
              target="_blank"
              rel="noreferrer"
              className="
                border
                border-slate-600
                text-gray-300
                hover:border-cyan-400
                hover:text-cyan-400
                px-7
                py-3
                rounded-lg
                transition
              "
            >
              LinkedIn
            </a>

          </div>

        </motion.div>

        {/* Right Side */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >

          <img
            src={profile}
            alt="Eshaal Khan"
            className="
              w-80
              h-80
              rounded-full
              object-cover
              object-[center_20%]
              border-4
              border-cyan-400
              shadow-2xl
              shadow-cyan-500/30
            "
          />

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;
