
import img from"../assets/image/WhatsApp Image 2025-12-09 at 17.41.54_eed1b26a.jpg"

const Profile=()=>{
    const profile=[{name:"P.VELMURUGAN",role:"Frontend Developer",notes:"Passionate frontend developer skilled in React,Javascript and modern UL design"}]

    return(<>
    
        <div className="flex flex-col">
            <div>
            <img className="h-30 w-30 m-auto rounded-full " src={img} alt="" /></div>
            <div className="text-center mb-3">
            <h1 className="font-bold ">{profile[0].name}</h1>
            
            <h2>{profile[0].role}</h2>
           <p>{profile[0].notes}</p> 
            </div>
        </div>
    
    
    </>)
}
export default Profile