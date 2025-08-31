const User=({data})=>{
    return(
        <div style={{
            border:"2px solid green",
            padding:"10px",
            margin:"10px",
            borderRadius:"10px",
            width:"500px"

        }}  
        >
           <h3>Name: <span style={{color:'red'}}> {data.name}</span>  </h3>
           <h3>ID: <span style={{color:'red'}}> {data.id}</span>  </h3>
           <h3>Email: <span style={{color:'red'}}> {data.email}</span>  </h3>
           <h3>College: <span style={{color:'red'}}> {data.college}</span>  </h3>
        </div>
    )
}
export default User;