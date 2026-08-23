import { motion } from "framer-motion";

function Experience() {
  const responsibilities = [
    "Designed AI-driven monitoring systems to proactively identify and resolve issues across multicloud and hybrid environments.",
    "Implemented machine learning algorithms for system-performance prediction and real-time anomaly detection.",
    "Optimized event-management workflows by automating incident identification and response to reduce manual intervention.",
    "Collaborated with DevOps teams to integrate AI-based tools into CI/CD pipelines for enhanced monitoring and feedback loops.",
    "Configured and maintained AIOps platforms including Moogsoft, BigPanda, and Splunk for incident management and operational monitoring.",
    "Developed and refined predictive models using historical data to forecast system failures and performance degradation.",
    "Automated incident triage and remediation workflows using AI-driven approaches to improve mean time to resolution (MTTR).",
    "Created dashboards and reporting systems for real-time visibility into system health and alerting.",
    "Implemented machine-learning-based root cause analysis (RCA) capabilities to support faster problem resolution.",
    "Integrated monitoring tools with AIOps solutions to collect and correlate logs, metrics, and traces for comprehensive observability.",
    "Applied anomaly detection and pattern recognition techniques to support security monitoring and threat identification.",
    "Worked with large volumes of telemetry data while considering model performance, scalability, and latency.",
    "Applied data governance and compliance considerations when deploying AI solutions in monitoring and operational environments.",
    "Worked with cross-functional teams on AI-driven infrastructure, network, and application-performance monitoring solutions.",
    "Tested and validated AI models for accuracy and reliability in identifying and classifying operational events.",
    "Improved alerting systems by reducing monitoring noise and creating more relevant and actionable alerts.",
    "Contributed to AI-based real-time monitoring, fault detection, and performance optimization initiatives.",
    "Maintained and updated machine learning models through retraining as operational environments and service configurations changed.",
    "Applied industry best practices and kept up with developments in AIOps and artificial intelligence.",
    "Contributed to incident-response initiatives by using AI-driven monitoring to detect, classify, and prioritize critical operational issues.",
  ];

  const technologies = [
    "Artificial Intelligence",
    "Machine Learning",
    "AIOps",
    "Moogsoft",
    "BigPanda",
    "Splunk",
    "Predictive Analytics",
    "Anomaly Detection",
    "Root Cause Analysis",
    "Observability",
    "CI/CD",
    "Incident Management",
    "Infrastructure Monitoring",
    "Telemetry Analysis",
  ];

  return (
    <motion.section
      id="experience"
      className="py-20 px-6 bg-slate-900"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          Professional Experience
        </h2>

        <div className="bg-slate-950 p-8 rounded-2xl border border-cyan-400/30">

          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">

            <div>
              <h3 className="text-2xl font-bold text-white">
                Artificial Intelligence Operations
              </h3>

              <p className="text-cyan-400 mt-2 text-lg">
                Al-Nafi E-Learning Pvt. Ltd.
              </p>

              <p className="text-gray-400 mt-1">
                Remote
              </p>
            </div>

            <span className="text-gray-400">
              July 2024 – July 2025
            </span>

          </div>

          <p className="text-gray-300 mt-6 leading-relaxed">
            Worked on AI-driven IT operations, intelligent monitoring,
            machine learning-based anomaly detection, predictive analytics,
            incident management, observability, and automation across
            multicloud and hybrid environments.
          </p>

          <div className="mt-8">

            <h4 className="text-xl font-semibold text-white mb-4">
              Professional Responsibilities
            </h4>

            <ul className="space-y-3 text-gray-300">

              {responsibilities.map((responsibility) => (
                <li
                  key={responsibility}
                  className="leading-relaxed"
                >
                  <span className="text-cyan-400 mr-2">✓</span>
                  {responsibility}
                </li>
              ))}

            </ul>

          </div>

          <div className="mt-8">

            <h4 className="text-xl font-semibold text-white mb-4">
              Technologies & Areas
            </h4>

            <div className="flex flex-wrap gap-3">

              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="
                    px-4
                    py-2
                    rounded-full
                    bg-cyan-500/10
                    text-cyan-300
                    border
                    border-cyan-400/30
                  "
                >
                  {technology}
                </span>
              ))}

            </div>

          </div>

        </div>

      </div>
    </motion.section>
  );
}

export default Experience;
