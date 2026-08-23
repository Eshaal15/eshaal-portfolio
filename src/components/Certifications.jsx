function Certifications() {
  const certifications = [
    {
      title: "Diploma in Artificial Intelligence Operations (AIOps)",
      issuer: "Al Nafi International College",
      period: "December 2025",
      description:
        "EduQual Level 6 Diploma in Artificial Intelligence Operations (AIOps), completed through hands-on training in artificial intelligence, machine learning, cloud infrastructure, DevOps, observability, automation, and intelligent IT operations.",
      skills: [
        "Artificial Intelligence",
        "AIOps",
        "Machine Learning",
        "Deep Learning",
        "Python",
        "Data Analysis",
        "Predictive Analytics",
        "Anomaly Detection",
        "MLOps",
        "AWS",
        "Google Cloud Platform",
        "Kubernetes",
        "Docker",
        "Linux",
        "Prometheus",
        "Grafana",
        "Elastic Stack",
        "Elasticsearch",
        "Splunk",
        "CI/CD",
        "Git",
      ],
    },
  ];

  return (
    <section
      id="certifications"
      className="py-20 px-6 bg-slate-950"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          Certifications
        </h2>

        <div className="grid gap-8">

          {certifications.map((certification) => (

            <div
              key={certification.title}
              className="
                bg-slate-900
                p-8
                rounded-2xl
                border
                border-cyan-400/30
                hover:border-cyan-400
                transition
              "
            >

              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">

                <div>

                  <h3 className="text-2xl font-bold text-white">
                    {certification.title}
                  </h3>

                  <p className="text-cyan-400 mt-2 text-lg">
                    {certification.issuer}
                  </p>

                </div>

                <span className="text-gray-400">
                  Issued December 2025
                </span>

              </div>

              <p className="text-gray-300 mt-6 leading-relaxed">
                {certification.description}
              </p>

              <div className="flex flex-wrap gap-3 mt-6">

                {certification.skills.map((skill) => (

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

export default Certifications;
