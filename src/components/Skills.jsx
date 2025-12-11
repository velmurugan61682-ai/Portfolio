import React from 'react'

const Skills = () => {
    const project = [{ name: "HTML" }, { name: "CSS" }, { name: "JavaScripts" }, { name: "React" }, { name: "Git" }]
    return (
        <>
            <div className="px-4 py-8">
                <h1 className='text-4xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
                    Skills
                </h1>
                <div className='relative'>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 rounded-3xl blur-lg opacity-50"></div>
                    <div className="relative border-2 border-gray-200 bg-gradient-to-r from-white to-gray-50 rounded-3xl p-6 shadow-xl">
                        <ul className='flex flex-wrap justify-center gap-4'>
                            {project.map((e, i) => (
                                <li
                                    className='text-white px-6 py-3 rounded-2xl bg-gradient-to-r from-gray-800 to-gray-900 hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 hover:shadow-2xl cursor-pointer font-medium text-lg border border-gray-300 hover:border-blue-400 shadow-lg m-1'
                                    key={i}>
                                    {e.name}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </>)
}

export default Skills