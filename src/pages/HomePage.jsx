import About from '../components/About'
import Navbar from '../components/Navbar'
import Profile from '../components/Profile'
import Projects from '../components/Project'
import Skills from '../components/Skills'

const HomePage = () => {
    return (
        <div className='bg-gradient-to-b from-gray-50 to-white min-h-screen'>
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
                <Profile />
                <About />
                <Skills />
                <Projects />
                <div className="py-8 text-center text-gray-500">
                    <p>© {new Date().getFullYear()} P.VELMURUGAN. All rights reserved.</p>
                </div>
            </div>
        </div>
    )
}

export default HomePage