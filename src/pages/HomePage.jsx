
import About from '../components/About'
import Navbar from '../components/Navbar'
import Profile from '../components/Profile'
import Project from '../components/Project'
import Skills from '../components/Skills'


const HomePage = () => {
  return (
    <div className='bg-gray-300'>

        < Navbar/>
        <br />
        <Profile />
        <br />
        < About/>
        <br />
        <Skills/>
        <br />
        
        <Project />
        
    </div>
  )
}

export default HomePage