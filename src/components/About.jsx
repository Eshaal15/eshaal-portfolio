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
          that combine Artificial Intelligence, Machine Learning, Cloud
          Computing, and DevOps practices to improve infrastructure monitoring,
          automation, and reliability.
        </p>

        <p className="text-gray-300 text-lg leading-relaxed mt-6">
          I have hands-on experience developing AI-driven solutions,
          cloud-native monitoring systems, and automation workflows using
          Python, AWS, Kubernetes, Docker, MLOps, and observability tools such
          as Prometheus, Grafana, Elastic Stack, and Splunk.
        </p>

        <p className="text-gray-300 text-lg leading-relaxed mt-6">
          My focus is designing scalable AI-powered solutions, automating
          operations, and exploring the intersection of Artificial Intelligence,
          cloud infrastructure, and modern DevOps practices.
        </p>

      </div>
    </motion.section>
  );
}

export default About;