import { motion } from "framer-motion";

function Certifications() {
  return (
    <motion.section
      className="py-20 px-6 bg-slate-900"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 mb-10 text-center">
          Certifications
        </h2>

        <motion.div
          className="bg-slate-950 rounded-xl p-8 border border-slate-700 shadow-xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          whileHover={{
            scale: 1.02,
            borderColor: "#22d3ee",
          }}
        >
          <h3 className="text-2xl font-bold text-white">
            Diploma in Artificial Intelligence Operations (AIOps)
          </h3>

          <p className="text-cyan-300 mt-2">
            Al Nafi International College
          </p>

          <p className="text-gray-400 mt-2">
            EduQual Level 6 Diploma • 2025
          </p>

          <p className="text-gray-300 mt-6 leading-relaxed">
            Completed practical training in Artificial Intelligence Operations,
            Machine Learning, MLOps, Cloud Computing, AWS, Kubernetes,
            Docker, Python, Linux, DevOps, observability, monitoring,
            and automation workflows.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            {[
              "Artificial Intelligence",
              "AIOps",
              "Machine Learning",
              "MLOps",
              "Python",
              "AWS",
              "Kubernetes",
              "Docker",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-cyan-500/10 text-cyan-300 rounded-full border border-cyan-400/30 hover:bg-cyan-500 hover:text-black transition duration-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
}

export default Certifications;