import "./AddForm.css"
import { useState } from "react";
export default function AddForm(props){

    const [name, setName] = useState("");
    const [gender, setGender] = useState("ชาย");
    const {data,setData} = props

    function saveData(e){
        e.preventDefault();
        // console.log(data[data.length-1]);
        const person = {
            id: data[data.length-1] !== undefined ? data[data.length-1].id+1 : 0,
            name:name,
            gender:gender
        }
        console.log(person);
        setData([
            ...data,
            person
        ])
        setName("")
        setGender("ชาย")
        

    }
    return(
        <section className="container">
        <form onSubmit={saveData}>
            <label>ชื่อประชากร</label>
            <input value={name} type="text" onChange={(e)=>{
                setName(e.target.value)
                
            }}></input>
            <select value={gender} onChange={(e)=>{
                setGender(e.target.value)
            }}>
                <option>ชาย</option>
                <option>หญิง</option>
            </select>
            <button type="submit" className="btn-save" >บันทึก</button>
        </form>
        </section>
    );
}