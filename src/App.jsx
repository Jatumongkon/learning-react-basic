import { useState,useEffect } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import Header from "./components/Header";
import PersonList from "./components/PersonList";
import "./App.css";
import AddForm from "./components/AddForm";
function App() {
  // const [count, setCount] = useState(0);
  const name = "jatumongkhon ";
  // const counter = 0
  const [counter, setCounter] = useState(10);
  const [theme,setTheme] = useState(localStorage.getItem("mode") === undefined? "light":localStorage.getItem("mode"));

  // function add(){
  //   setCounter(counter+1)
  // }
  function subtract() {
    setCounter(counter + 1);
  }

useEffect(()=>{
  console.log("Rander Component");
  
})
useEffect(()=>{
  console.log("Rander Component one time");
  
},[])

//   function reset(){
  //   setCounter(10)
  // }
  const [data, setData] = useState([
    { id: 1, name: "ก้อง", gender: "ชาย" },
    { id: 2, name: "น้ำ", gender: "หญิง" },
    { id: 3, name: "โจ้", gender: "ชาย" },
    { id: 4, name: "พลอย", gender: "หญิง" },
  ]);
  
  useEffect(()=>{
    console.log("บันทึก mode");
    localStorage.setItem("mode",theme)
    
  },[theme])
  

  function deleteUser(id){
    const result = data.filter((user)=> user.id !== id);
    setData(result)
  }




  return (
    <div className={theme}>
          <div className="App">
      <Header title="PersonApp" theme={theme} setTheme={setTheme}></Header>
      
      <h1>hello {name}</h1>
      {/* <p1>ที่อยู่ :</p1> */}
      <main>
        {/* <div>
          <h1>{counter}</h1>
          <div>
            <button onClick={() => setCounter(counter + 1)}>เพิ่ม</button>{" "}
            <button onClick={subtract}>ลบ</button>{" "}
          </div>
          <button onClick={() => setCounter(10)}>reset</button>
        </div> */}


      < AddForm data={data} setData={setData}/>
      <PersonList data={data} deleteUser={deleteUser} />

      </main>

    </div>
    </div>
    

  );
}

export default App;
