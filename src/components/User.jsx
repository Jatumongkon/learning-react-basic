// const User=(props)=>{
//     return (

//     );
// }

// export default User;
import man from "../assets/man.png";
import woman from "../assets/woman.png";

function User({item ,deleteUser}){
    
    
    return(
        <>
        <li key={item.id} style={{borderStyle:"solid", borderColor :item.gender == "ชาย" ? "green" : "pink"}}>
              <img
                src={item.gender == "ชาย" ? man : woman}
                width={50}
                height={50}
              ></img>
              <p>
                {item.name} 
              </p>
                <div className="control">
                    <button onClick={()=>deleteUser(item.id)}>ลบ</button>
                </div>
            </li>
        </>
    )
}

export default User;