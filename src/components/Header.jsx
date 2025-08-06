import "./Header.css"


const Header = ({title,theme,setTheme})=>{


    function toggleTheme(){
    if(theme==="light"){
        setTheme("dark")
    }
     else{
        setTheme("light")
    }
    console.log(theme);
    
}
    return(
    <nav>
        <h1>{title}</h1>
        <button onClick={toggleTheme}>Light/Dark</button>
    </nav>
);
}
export default Header;