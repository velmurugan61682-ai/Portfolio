const Navbar = () => {
    const select = [{ link: "Home" }, { link: "About" }, { link: "Skills" }, { link: "Project" }, { link: "Contact" }]

    return (<>
        <nav className="h-20 bg-gradient-to-r from-gray-900 to-black flex justify-between items-center px-6 shadow-xl sticky top-0 z-50">
            <h1 className="items-center bg-gradient-to-r from-blue-500 to-purple-600 text-white text-2xl font-bold rounded-xl p-3 m-2 hover:from-purple-600 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 cursor-pointer shadow-lg">
                Portfolio
            </h1>

            <ul className="text-white text-lg flex gap-2">
                {select.map((e, i) => (
                    <li
                        className="rounded-xl p-3 m-1 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-700 transition-all duration-300 cursor-pointer border border-transparent hover:border-blue-400 hover:shadow-lg hover:scale-105"
                        key={i}>
                        {e.link}
                    </li>
                ))}
            </ul>
        </nav>
    </>)
}

export default Navbar