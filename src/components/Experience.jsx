import { motion } from "framer-motion";

function Experience() {
  return (
    <motion.section
      id="experience"
      className="py-20 px-6"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 mb-10 text-center">
          Experience
        </h2>

        <motion.div
          className="bg-slate-900 rounded-xl p-8 border border-slate-700 shadow-xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          whileHover={{
            scale: 1.02,
            borderColor: "#22d3ee",
          }}
        >
          <h3 className="text-3xl font-bold text-white">
            AI & AIOps Engineer Intern
          </h3>

          <p className="text-cyan-300 mt-2">
            Al-Nafi E-Learning Pvt. Ltd.
          </p>

          <p className="text-gray-400 mt-2">
            July 2024 – July 2025 • Remote
          </p>

          <ul className="mt-6 space-y-3 text-gray-300">
            <li>✔ Developed AI-driven AIOps monitoring solutions using machine learning.</li>
            <li>✔ Built cloud-native environments with AWS, Kubernetes, Docker, and OpenShift.</li>
            <li>✔ Created ML pipelines using Python, Pandas, NumPy, and Scikit-Learn.</li>
            <li>✔ Implemented monitoring with Prometheus, Grafana, ELK Stack, and Splunk.</li>
            <li>✔ Applied AIOps and MLOps concepts to improve incident detection and automation.</li>
          </ul>

          <div className="flex flex-wrap gap-3 mt-8">
            {[
              "AIOps",
              "Machine Learning",
              "Python",
              "AWS",
              "Kubernetes",
              "Docker",
              "Prometheus",
              "Grafana",
              "Splunk",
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

export default Experience;