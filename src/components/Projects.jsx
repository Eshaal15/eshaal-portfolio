function Projects() {

  const technologies = [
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
    "ELK Stack",
    "Elasticsearch",
  ];


  return (
    <section id="projects" className="py-20 px-6 bg-slate-900">

      <div className="max-w-6xl mx-auto">


        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          Featured Projects
        </h2>



        <div
          className="
          bg-slate-950
          rounded-2xl
          p-8
          border
          border-slate-700
          hover:border-cyan-400
          transition
          "
        >


          <h3 className="text-3xl font-bold text-white">
            Intelligent AIOps Monitoring System
          </h3>


          <p className="text-cyan-400 mt-3">
            AI-driven IT operations monitoring and automated incident intelligence platform
          </p>



          <div className="mt-8">

            <h4 className="text-xl font-semibold text-white mb-3">
              Overview
            </h4>

            <p className="text-gray-300 leading-relaxed">

              Developed an AI-driven IT operations monitoring system using
              machine learning models to detect anomalies and predict
              infrastructure incidents from operational logs and metric data.

              The system integrates machine learning with cloud-native
              monitoring technologies to improve observability, incident
              detection, and automated response capabilities.

            </p>

          </div>




          <div className="mt-8">

            <h4 className="text-xl font-semibold text-white mb-3">
              Key Features
            </h4>


            <ul className="text-gray-300 space-y-3">

              <li>
                ✓ Machine learning based anomaly detection using Isolation Forest
              </li>

              <li>
                ✓ Predictive incident analysis using LSTM models
              </li>

              <li>
                ✓ Log and metric analysis through ELK Stack and Prometheus
              </li>

              <li>
                ✓ Kubernetes-based cloud deployment environment
              </li>

              <li>
                ✓ Automated remediation workflows for operational issues
              </li>

              <li>
                ✓ Real-time monitoring dashboards using Grafana
              </li>

            </ul>

          </div>




          <div className="mt-8">

            <h4 className="text-xl font-semibold text-white mb-4">
              Technologies Used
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




          <div className="mt-10">

            <a
              href="https://github.com/Eshaal15"
              target="_blank"
              rel="noreferrer"
              className="
              bg-cyan-500
              text-black
              px-6
              py-3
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


      </div>


    </section>
  )
}


export default Projects