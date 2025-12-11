

const About = () => {
    const me=[{about:"About ME",Para:" I am a dedicated frontend developer with strong experience in React, JavaScript, and TailwindCSS. I enjoy transforming ideas into functional, visually appealing interfaces with clean code and optimized performance. My work philosophy is simple — write scalable code, maintain clean UI, and ensure the best user experience across devices. I love learning new tools, improving my skills, and building real projects that showcase creativity and problem-solving."}]
  return (
    <>
    <h1 className="text-3xl font-bold mb-4">{me[0].about}</h1>
    <div className="border-2  p-3 h-30 rounded-2xl">
        
        
        <p>{me[0].Para}</p>
        <p>{me[0].link}</p>
        

    </div>

    
    
    </>
  )
}

export default About