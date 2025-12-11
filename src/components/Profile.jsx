import img from "../assets/velu.jpg"

const Profile = () => {
    const profile = [{ name: "P.VELMURUGAN", role: "Frontend Developer", notes: "Passionate frontend developer skilled in React, Javascript and modern UL design" }]

    return (<>
        <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-b from-gray-100 to-white rounded-3xl shadow-2xl mx-4 my-6 border border-gray-200">
            <div className="relative mb-6">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-lg opacity-30"></div>
                <img
                    className="h-48 w-48 rounded-full border-4 border-white shadow-2xl object-cover transform hover:scale-105 transition-transform duration-300"
                    src={img}
                    alt="Profile"
                />
            </div>
            <div className="text-center space-y-4">
                <h1 className="font-bold text-4xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {profile[0].name}
                </h1>
                <h2 className="text-2xl font-semibold text-gray-800 bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
                    {profile[0].role}
                </h2>
                <p className="text-gray-600 text-lg max-w-2xl leading-relaxed px-4 py-3 bg-gradient-to-r from-gray-50 to-white rounded-2xl shadow-inner border border-gray-100">
                    {profile[0].notes}
                </p>
            </div>
        </div>
    </>)
}

export default Profile