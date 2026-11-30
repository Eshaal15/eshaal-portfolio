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
          I am a junior DevOps and AIOps candidate with hands-on training in
          Linux, Python, Docker, Kubernetes, CI/CD and monitoring. I completed
          a Diploma in Artificial Intelligence Operations (EduQual Level 6) at
          Al Nafi International College, including a lab-based job training
          program and more than 1,000 guided labs.
        </p>

        <p className="text-gray-300 text-lg leading-relaxed mt-6">
          I built a personal AIOps monitoring project that uses Isolation
          Forest for anomaly detection and an LSTM model for incident-risk
          prediction, with Prometheus, Grafana, the ELK Stack, Docker and
          Kubernetes. It runs on simulated metrics, and its remediation layer
          works in dry-run mode only.
        </p>

        <p className="text-gray-300 text-lg leading-relaxed mt-6">
          I am looking for an entry-level remote role in DevOps, Linux or
          cloud support, QA automation or Python automation, where I can keep
          learning and contribute to reliable infrastructure.
        </p>

      </div>
    </motion.section>
  );
}

export default About;
