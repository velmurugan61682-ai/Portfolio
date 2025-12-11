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
        <div className="p-8 bg-gradient-to-b from-gray-100 to-white">
            <h2 className="text-4xl font-bold mb-10 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Projects
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
                {projects.map((p, i) => (
                    <div
                        key={i}
                        className="relative group"
                    >
                        <div className="absolute -inset-3 bg-gradient-to-r from-blue-400 to-purple-500 rounded-3xl blur-lg opacity-20 group-hover:opacity-30 transition duration-500"></div>
                        <div className="relative p-6 border-2 border-gray-200 rounded-2xl bg-gradient-to-br from-white to-gray-50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.03] group-hover:border-blue-300">
                            <div className="flex items-center mb-4">
                                <div className="h-3 w-3 bg-blue-500 rounded-full mr-2"></div>
                                <h3 className="text-2xl font-bold text-gray-800">{p.title}</h3>
                            </div>
                            <p className="text-gray-600 mb-6 leading-relaxed">{p.desc}</p>

                            <div className="flex gap-2 flex-wrap">
                                {p.tech.map((t, j) => (
                                    <span
                                        key={j}
                                        className="px-4 py-2 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-xl text-sm font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 cursor-default border border-gray-300"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                            <div className="mt-6 pt-4 border-t border-gray-100">
                                <div className="text-blue-600 font-medium hover:text-purple-600 transition-colors cursor-pointer inline-flex items-center">
                                    View Details
                                    <span className="ml-2 transform group-hover:translate-x-2 transition-transform">→</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Projects;