function Experience() {

  const experiences = [
    {
      role: "Artificial Intelligence Operations Engineer Intern",
      company: "Al-Nafi E-Learning Pvt. Ltd.",
      period: "July 2024 - July 2025 | Remote",

      description:
        "Completed an intensive hands-on AI Operations training program focused on AI-driven monitoring, machine learning, cloud-native technologies, automation, and modern DevOps practices.",

      skills: [
        "Artificial Intelligence",
        "AIOps",
        "Machine Learning",
        "MLOps",
        "AWS",
        "Kubernetes",
        "Docker",
        "OpenShift",
        "Linux",
      ],
    },

    {
      role: "AI Operations & Cloud Infrastructure Training",
      company: "Al-Nafi Cloud Platform",

      period: "July 2024 - July 2025",

      description:
        "Developed practical experience in container orchestration, machine learning pipelines, infrastructure automation, monitoring systems, and cloud-native environments.",

      skills: [
        "Python",
        "Bash",
        "CI/CD",
        "Prometheus",
        "Grafana",
        "ELK Stack",
        "Splunk",
        "Ansible",
      ],
    },
  ];


  return (
    <section id="experience" className="py-20 px-6 bg-slate-950">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          Experience
        </h2>


        <div className="space-y-8">

          {experiences.map((experience) => (

            <div
              key={experience.role}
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

              <div className="flex flex-col md:flex-row md:justify-between">

                <div>

                  <h3 className="text-2xl font-bold text-white">
                    {experience.role}
                  </h3>

                  <p className="text-cyan-400 mt-2">
                    {experience.company}
                  </p>

                </div>


                <p className="text-gray-400 mt-3 md:mt-0">
                  {experience.period}
                </p>

              </div>


              <p className="text-gray-300 mt-6 leading-relaxed">
                {experience.description}
              </p>


              <div className="flex flex-wrap gap-3 mt-6">

                {experience.skills.map((skill) => (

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
  )
}

export default Experience