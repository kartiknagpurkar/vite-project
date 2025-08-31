function Wrapper({children,color="green"}){
    return(
        <div style={{color:color,  border:"solid red 3px", width:"200px", height:"100px",margin:"10px", padding:"10px"}}>
         {children}
            
        </div>
    )
}

export default Wrapper;