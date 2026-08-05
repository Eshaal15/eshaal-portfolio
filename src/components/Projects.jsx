import { motion } from "framer-motion";

function Projects() {
  return (
    <motion.section
      id="projects"
      className="py-20 px-6 bg-slate-900"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 mb-10 text-center">
          Projects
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

          <h3 className="text-3xl font-bold text-white">
            Intelligent AIOps Monitoring System
          </h3>

          <p className="text-gray-300 mt-5 leading-relaxed">
            Developed an AI-driven AIOps monitoring system to enhance
            infrastructure observability through machine learning-based
            anomaly detection, predictive analytics, and automated incident
            response.
          </p>

          <p className="text-gray-300 mt-4 leading-relaxed">
            The system integrates machine learning models with cloud-native
            monitoring technologies to analyze operational data, identify
            abnormal system behavior, and enable faster incident detection,
            analysis, and automated resolution.
          </p>

          <h4 className="text-xl text-cyan-400 mt-8 mb-4">
            Technologies Used
          </h4>

          <div className="flex flex-wrap gap-3">

            {[
              "Python",
              "Machine Learning",
              "Isolation Forest",
              "LSTM",
              "Scikit-Learn",
              "AWS",
              "Kubernetes",
              "Docker",
              "Prometheus",
              "Grafana",
              "Elastic Stack (ELK)",
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-cyan-500/10 text-cyan-300 rounded-full border border-cyan-400/30 hover:bg-cyan-500 hover:text-black transition duration-300"
              >
                {tech}
              </span>
            ))}

          </div>

          <h4 className="text-xl text-cyan-400 mt-8 mb-4">
            Key Features
          </h4>

          <ul className="space-y-3 text-gray-300">
            <li>✔ AI-based anomaly detection for unusual system behavior</li>
            <li>✔ Predictive incident analysis using machine learning models</li>
            <li>✔ Cloud-native monitoring within Kubernetes environments</li>
            <li>✔ Centralized logging and metrics visualization</li>
            <li>✔ Automated incident response and remediation workflows</li>
          </ul>

          <div className="mt-10">

            <a
              href="https://github.com/Eshaal15"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-cyan-500 text-black font-semibold rounded-lg hover:bg-cyan-400 hover:scale-105 transition duration-300"
            >
              View GitHub →
            </a>

          </div>

        </motion.div>

      </div>
    </motion.section>
  );
}

export default Projects;