import { motion } from "framer-motion";

function Hero() {
  return (
    <motion.section
      className="min-h-screen flex items-center justify-center px-6"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-center">

        <h1 className="text-5xl md:text-7xl font-bold text-white">
          Eshaal Khan
        </h1>

        <h2 className="mt-4 text-3xl text-cyan-400">
          AI & AIOps Engineer
        </h2>

        <p className="mt-6 text-lg text-gray-300">
          Artificial Intelligence • Machine Learning • MLOps • Cloud Computing
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a
  href="#projects"
  className="px-6 py-3 bg-cyan-500 text-black rounded-lg hover:bg-cyan-400 hover:scale-105 transition duration-300 inline-block"
>
  View Projects
</a>

          <a
  href="https://github.com/Eshaal15"
  target="_blank"
  rel="noopener noreferrer"
  className="px-6 py-3 border border-cyan-400 text-cyan-300 rounded-lg hover:bg-cyan-500 hover:text-black hover:scale-105 transition duration-300 inline-block"
>
  GitHub
</a>
        </div>

      </div>
    </motion.section>
  );
}

export default Hero;