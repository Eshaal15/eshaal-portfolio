function Education() {

  const education = [
    {
      title: "Diploma in Artificial Intelligence Operations (AIOps), EduQual Level 6",
      institution: "Al Nafi International College",
      period: "July 2024 - December 2025",
    },
    {
      title: "International Advanced Subsidiary (IAS)",
      period: "January 2025 - May 2025",
    },
    {
      title: "IGCSE",
      period: "May 2023 - November 2025",
    },
  ];


  return (
    <section id="education" className="py-20 px-6 bg-slate-900">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          Education
        </h2>


        <div className="grid md:grid-cols-2 gap-8">

          {education.map((item) => (

            <div
              key={item.title}
              className="
              bg-slate-950
              p-8
              rounded-2xl
              border
              border-slate-700
              hover:border-cyan-400
              transition
              "
            >

              <h3 className="text-2xl font-bold text-white">
                {item.title}
              </h3>

              {item.institution && (
                <p className="text-gray-300 mt-3">
                  {item.institution}
                </p>
              )}

              <p className="text-cyan-400 mt-3">
                {item.period}
              </p>


            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Education
