import { useState } from "react";

function Skills(){


    const [Skills,setSkills]=useState([]);

    const handleCheck=(event)=>{
        console.log(event.target.value,event.target.checked);
        if(event.target.checked){
            setSkills([...Skills,event.target.value])
        }else{
            setSkills([...Skills.filter((item)=>item!=event.target.value)])
        }
    }
    return(
        <div>

        <input type="checkbox" value="PHP" onChange={handleCheck} id="php" />
        <label htmlFor="php">PHP</label> <br/> <br/>

        <input type="checkbox"  onChange={handleCheck} value="java" id="java" />
        <label htmlFor="java">JAVA</label><br/> <br/>

        <input type="checkbox"  onChange={handleCheck} value="HTML" id="html" />
        <label htmlFor="html">HTML</label><br/> <br/>

        <input type="checkbox"  onChange={handleCheck} value="CSS" id="css" />
        <label htmlFor="css">CSS</label><br/> <br/>

        <input type="checkbox"  onChange={handleCheck} value="Python" id="python" />
        <label htmlFor="python">PYTHON</label><br/> <br/>

        <input type="checkbox"  onChange={handleCheck} value="Javascript" id="javascript" />
        <label htmlFor="javascript">JAVASCRIPT</label>

        <h2>{Skills.toString()}</h2>
        </div>
    )
}
export default Skills;