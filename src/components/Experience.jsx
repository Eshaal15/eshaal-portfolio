import { motion } from "framer-motion";

function Experience() {
  const highlights = [
    "Deployed containerized applications with Docker, Docker Compose, Kubernetes and Red Hat OpenShift in lab environments.",
    "Built data-cleaning and machine learning pipelines in Python using pandas, NumPy and scikit-learn.",
    "Practiced Linux administration: users and permissions, SELinux, LVM, SSH, systemd, cron and log analysis.",
    "Wrote Python and Bash scripts to automate file handling, log parsing and system tasks.",
    "Set up monitoring and observability with Prometheus, Grafana and the ELK Stack.",
    "Worked through hands-on labs in CI/CD, Ansible and Terraform.",
    "Performance was assessed through automated lab reports on the Al Nafi Cloud Platform, with typical scores of 75–90% according to the provider's letter.",
  ];

  const technologies = [
    "Linux",
    "Python",
    "Bash",
    "Docker",
    "Kubernetes",
    "OpenShift",
    "Ansible",
    "Terraform",
    "Git",
    "CI/CD",
    "Prometheus",
    "Grafana",
    "ELK Stack",
    "scikit-learn",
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
          Training Experience
        </h2>

        <div className="bg-slate-950 p-8 rounded-2xl border border-cyan-400/30">

          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">

            <div>
              <h3 className="text-2xl font-bold text-white">
                Training Intern (Job Training Program)
              </h3>

              <p className="text-cyan-400 mt-2 text-lg">
                Al Nafi International College
              </p>

              <p className="text-gray-400 mt-1">
                Remote · Internship
              </p>
            </div>

            <span className="text-gray-400">
              July 2024 – July 2025
            </span>

          </div>

          <p className="text-gray-300 mt-6 leading-relaxed">
            Completed a lab-based job training program on the Al Nafi Cloud
            Platform, a simulated IT infrastructure environment, as part of a
            Diploma in Artificial Intelligence Operations (AIOps). An
            internship experience letter is available on request.
          </p>

          <div className="mt-8">

            <h4 className="text-xl font-semibold text-white mb-4">
              What I Practiced
            </h4>

            <ul className="space-y-3 text-gray-300">

              {highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="leading-relaxed"
                >
                  <span className="text-cyan-400 mr-2">✓</span>
                  {highlight}
                </li>
              ))}

            </ul>

          </div>

          <div className="mt-8">

            <h4 className="text-xl font-semibold text-white mb-4">
              Technologies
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
