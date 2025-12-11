const About = () => {
    const me = [{
        about: "About ME",
        Para: " I am a dedicated frontend developer with strong experience in React, JavaScript, and TailwindCSS. I enjoy transforming ideas into functional, visually appealing interfaces with clean code and optimized performance. My work philosophy is simple — write scalable code, maintain clean UI, and ensure the best user experience across devices. I love learning new tools, improving my skills, and building real projects that showcase creativity and problem-solving."
    }]
    return (
        <>
            <div className="px-4 py-8">
                <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {me[0].about}
                </h1>
                <div className="relative group">
                    <div className="absolute -inset-3 bg-gradient-to-r from-blue-400 to-purple-500 rounded-3xl blur-lg opacity-20 group-hover:opacity-30 transition duration-300"></div>
                    <div className="relative border-2 border-gray-200 p-8 h-auto rounded-3xl bg-gradient-to-br from-white to-gray-50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                        <p className="text-gray-700 text-lg leading-relaxed tracking-wide">
                            {me[0].Para}
                        </p>
                        <div className="flex justify-end mt-6">
                            <div className="flex space-x-2">
                                <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse"></div>
                                <div className="h-2 w-2 bg-purple-500 rounded-full animate-pulse delay-150"></div>
                                <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse delay-300"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default About