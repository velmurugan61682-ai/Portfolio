const Projects = () => {
  const projects = [
    {
      title: "Movie App",
      tech: ["React", "TailwindCSS", "API"],
      desc: "A responsive movie listing app with search, filters, and live API integration using TMDB.",
    },
    {
      title: "Portfolio Website",
      tech: ["React", "TailwindCSS"],
      desc: "Personal portfolio with smooth UI and responsive design.",
    },
    {
      title: "Login UI System",
      tech: ["React", "TailwindCSS", "Formik"],
      desc: "Authentication UI with validation and modern design.",
    }
  ];

  return (
    <div className="p-6 bg-gray-300">
      <h2 className="text-3xl font-bold mb-4">Projects</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <div key={i} className="p-4 border rounded-lg shadow">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="text-gray-600 mt-1">{p.desc}</p>

            <div className="flex gap-2 mt-3 flex-wrap">
              {p.tech.map((t, j) => (
                <span key={j} className="px-3 py-1 bg-black text-white rounded-md text-sm">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;