

const Navbar=()=>{
    const select=[{link:"Home"},{link:"About"},{link:"Skills"},{link:"Project"},{link:"Contact"}]

    return(<>
    <nav className="h-18 bg-black flex justify-between items-center">
        <h1 className="items-center bg-white  text-2xl font-bold rounded-2xl p-1.5 m-2 hover:bg-blue-200" >Portfolio</h1>
        
            <ul className="text-white text-2xl flex  gap-2">{select.map((e,i)=>(
                <li className="  rounded-2xl p-1.5 m-2 hover:bg-blue-200"key={i}>{e.link}</li>
            ))}</ul>
        
    </nav>
    
    
    
    </>
    )}
export default Navbar