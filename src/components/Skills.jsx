function Skills() {
  const skillGroups = [
    {
      title: "Cloud & DevOps",
      icon: "☁️",
      skills: [
        "Docker",
        "Docker Compose",
        "Podman",
        "Kubernetes",
        "Helm",
        "OpenShift",
        "Ansible",
        "Terraform",
        "Jenkins",
        "GitHub Actions",
        "Argo CD",
        "Git",
        "GitHub",
        "CI/CD",
        "AWS (basics)",
      ],
    },

    {
      title: "Programming & Systems",
      icon: "💻",
      skills: [
        "Python",
        "Bash",
        "SQL",
        "Linux",
        "RHEL Administration",
        "REST APIs",
        "FastAPI",
        "Automation",
      ],
    },

    {
      title: "AIOps & Observability",
      icon: "⚙️",
      skills: [
        "AIOps",
        "MLOps",
        "Infrastructure Monitoring",
        "Incident Risk Analysis",
        "Prometheus",
        "Grafana",
        "ELK Stack",
        "Elasticsearch",
        "Logstash",
        "Kibana",
      ],
    },

    {
      title: "Artificial Intelligence & Machine Learning",
      icon: "🧠",
      skills: [
        "Machine Learning",
        "Deep Learning",
        "Data Analysis",
        "Predictive Analytics",
        "Anomaly Detection",
        "Time-Series Prediction",
        "Scikit-Learn",
        "TensorFlow",
        "Keras",
        "ONNX Runtime",
      ],
    },

    {
      title: "Security Basics",
      icon: "🔐",
      skills: [
        "Linux Hardening",
        "SELinux",
        "firewalld",
        "SSH Security",
        "Secrets Management",
        "DevSecOps Basics",
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-slate-950">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {skillGroups.map((group) => (

            <div
              key={group.title}
              className="
                bg-slate-900
                p-8
                rounded-2xl
                border
                border-slate-700
                hover:border-cyan-400
                transition
              "
            >

              <div className="flex items-center gap-4 mb-6">

                <span className="text-4xl">
                  {group.icon}
                </span>

                <h3 className="text-xl font-semibold text-white">
                  {group.title}
                </h3>

              </div>

              <div className="flex flex-wrap gap-3">

                {group.skills.map((skill) => (

                  <span
                    key={skill}
                    className="
                      px-4
                      py-2
                      rounded-full
                      bg-cyan-500/10
                      text-cyan-300
                      border
                      border-cyan-400/30
                      hover:bg-cyan-500
                      hover:text-black
                      transition
                    "
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;
