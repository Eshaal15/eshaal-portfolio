function Projects() {
  const technologies = [
    "Python",
    "Machine Learning",
    "Isolation Forest",
    "LSTM",
    "Scikit-Learn",
    "Kubernetes",
    "Docker",
    "Prometheus",
    "Grafana",
    "ELK Stack",
    "Elasticsearch",
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-slate-900">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          Featured Projects
        </h2>

        <div className="bg-slate-950 p-8 rounded-2xl border border-slate-700">

          <h3 className="text-3xl font-bold text-white">
            Intelligent AIOps Monitoring System
          </h3>

          <p className="text-cyan-400 mt-3">
            A personal AIOps learning project combining machine learning,
            observability and container deployment
          </p>

          {/* Problem */}
          <div className="mt-8">
            <h4 className="text-xl font-semibold text-white">
              Problem
            </h4>

            <p className="text-gray-300 mt-3 leading-relaxed">
              Traditional monitoring systems generate large volumes of alerts,
              making it hard to identify critical incidents quickly. I wanted
              to learn how machine learning can help prioritise them.
            </p>
          </div>

          {/* Solution */}
          <div className="mt-8">
            <h4 className="text-xl font-semibold text-white">
              Solution
            </h4>

            <p className="text-gray-300 mt-3 leading-relaxed">
              Built an AIOps pipeline that uses machine learning models to
              analyse simulated infrastructure metrics, detect abnormal
              behaviour, estimate incident risk and recommend remediation
              actions.
            </p>
          </div>

          {/* Technical Implementation */}
          <div className="mt-8">
            <h4 className="text-xl font-semibold text-white">
              Technical Implementation
            </h4>

            <ul className="text-gray-300 mt-3 space-y-3">
              <li>
                ✓ Anomaly detection using Isolation Forest
              </li>

              <li>
                ✓ Infrastructure time-series prediction using an LSTM model
              </li>

              <li>
                ✓ Prometheus metrics and ELK Stack logging
              </li>

              <li>
                ✓ Monitoring stack deployed with Docker and Docker Compose
              </li>

              <li>
                ✓ Application packaged for Kubernetes deployment
              </li>

              <li>
                ✓ Grafana dashboards for operational visibility
              </li>

              <li>
                ✓ A DRY_RUN remediation decision layer that records
                recommended actions without changing any real systems
              </li>
            </ul>
          </div>

          {/* Technology Stack */}
          <div className="mt-8">
            <h4 className="text-xl font-semibold text-white mb-4">
              Technology Stack
            </h4>

            <div className="flex flex-wrap gap-3">
              {technologies.map((tech) => (
                <span
                  key={tech}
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
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Outcome */}
          <div className="mt-8">
            <h4 className="text-xl font-semibold text-white">
              Outcome
            </h4>

            <p className="text-gray-300 mt-3 leading-relaxed">
              A working end-to-end workflow that generates simulated
              infrastructure metrics, detects anomalies, estimates incident
              risk and records remediation decisions, with observability
              through Prometheus, Grafana and the ELK Stack.
            </p>
          </div>

          {/* Limitations */}
          <div className="mt-8">
            <h4 className="text-xl font-semibold text-white">
              Limitations
            </h4>

            <p className="text-gray-300 mt-3 leading-relaxed">
              The project uses simulated data and a heuristic risk weighting,
              and it was built with AI-assisted guidance. It is a learning
              project and is not production-ready.
            </p>
          </div>

          {/* GitHub Button */}
          <a
            href="https://github.com/Eshaal15/aiops-monitoring-system"
            target="_blank"
            rel="noreferrer"
            className="
              inline-block
              mt-10
              px-6
              py-3
              bg-cyan-500
              text-black
              rounded-lg
              font-semibold
              hover:bg-cyan-400
              transition
            "
          >
            View GitHub
          </a>

        </div>
      </div>
    </section>
  );
}

export default Projects;
