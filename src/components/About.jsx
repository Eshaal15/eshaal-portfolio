import { motion } from "framer-motion";

function About() {
  return (
    <motion.section
      id="about"
      className="py-20 px-6 bg-slate-900"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-4xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 mb-8">
          About Me
        </h2>

        <p className="text-gray-300 text-lg leading-relaxed">
          I am an AI & AIOps Engineer focused on building intelligent systems
          that combine Artificial Intelligence, Machine Learning, cloud
          infrastructure, and automation to improve monitoring, reliability,
          and operational efficiency.
        </p>

        <p className="text-gray-300 text-lg leading-relaxed mt-6">
          My work includes developing machine learning solutions for
          infrastructure monitoring, anomaly detection, time-series
          prediction, incident-risk analysis, and automated remediation
          workflows. I work primarily with Python, Scikit-learn, TensorFlow,
          Docker, Kubernetes, Prometheus, Grafana, and the ELK Stack.
        </p>

        <p className="text-gray-300 text-lg leading-relaxed mt-6">
          I am particularly interested in the intersection of AI and cloud
          operations, where machine learning can be used to make monitoring
          systems more intelligent, automate operational decisions, and build
          more reliable infrastructure.
        </p>

      </div>
    </motion.section>
  );
}

export default About;
