import { motion } from "framer-motion";

function Skills() {
  const skillGroups = [
    {
      title: "Artificial Intelligence",
      skills: [
        "Artificial Intelligence",
        "Machine Learning",
        "Deep Learning",
        "Anomaly Detection",
        "Predictive Analytics",
      ],
    },
    {
      title: "AIOps & MLOps",
      skills: [
        "AIOps",
        "MLOps",
        "Machine Learning Pipelines",
        "Model Deployment",
        "Automation",
      ],
    },
    {
      title: "Cloud & DevOps",
      skills: [
        "AWS",
        "Google Cloud Platform",
        "Kubernetes",
        "Docker",
        "Linux",
        "CI/CD",
      ],
    },
    {
      title: "Monitoring & Observability",
      skills: [
        "Prometheus",
        "Grafana",
        "Elastic Stack (ELK)",
        "Elasticsearch",
        "Splunk",
      ],
    },
  ];

  return (
    <motion.section
      id="skills"
      className="py-20 px-6"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 mb-10 text-center">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{
                scale: 1.03,
                borderColor: "#22d3ee",
              }}
              className="bg-slate-900 p-6 rounded-xl border border-slate-700 shadow-lg"
            >

              <h3 className="text-2xl font-semibold text-white mb-4">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">

                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-cyan-500/10 text-cyan-300 rounded-full border border-cyan-400/30 hover:bg-cyan-500 hover:text-black transition duration-300"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </motion.section>
  );
}

export default Skills;