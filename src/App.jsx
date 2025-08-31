
import "./App.css";
import User from "./User";
import Wrapper from "./Wrapper";
import Skills from "./Skills";
import Radio from "./radio";



function App() {

     const userData=[
              {
                     id: 1,
                   name:'kartik',
                   email:'knagpurkar2@gmail.com',
                   college:'NIT'
                   
               },
               {
                     id: 2,
                   name:'Nakul',
                   email:'nakulraut32@gmail.com',
                   college:'VIT'
                   
               },
               {
                     id: 3,
                   name:'Mayur',
                   email:'mayur432@gmail.com',
                   college:'MIT'
                   
               },
               {
                     id: 4,
                   name:'Harshal',
                   email:'Harshal342@gmail.com',
                   college:'KIT'
                   
               },
          ]
     

  return (
    <>

          <h2> Reuse Component in Loop</h2>
          {
               userData.map((user)=>(
                    <div key={user.id}>
                       <User data={user}/>
                    </div>
               ))
          }




























{/*  
 <h2>Dynamic Values Table</h2>

     <table border='1'>
          <thead>
               <tr>
                    <td>ID</td>
                    <td>Name</td>
                    <td>Email</td>
                    <td>College</td>
               </tr>
          </thead>
          <tbody>
             {
               userData.map((user)=>(
                      <tr key={user.id}>
                    <td>{user.id} </td>
                    <td>{user.name} </td>
                    <td>{user.email} </td>
                    <td>{user.college} </td>
               </tr>
               ))
             }
          </tbody>
     </table>

     <h2>Static Value Table</h2>
     <table border='1' >
          <thead >
               <tr >
                    <td>ID</td>
                    <td>Name</td>
                    <td>Email</td>
                    <td>College</td>
               </tr>
          </thead>
          <tbody>
                <tr >
                    <td>yce01</td>
                    <td>Kartik</td>
                    <td>kartik133@gmail.com</td>
                    <td>VIT</td>
               </tr>

          </tbody>
          <tbody>
                <tr >
                    <td>yce02</td>
                    <td>Mayur</td>
                    <td>mayur124@gmail.com</td>
                    <td>NIT</td>
               </tr>

          </tbody>
          <tbody>
                <tr >
                    <td>yce03</td>
                    <td>Nakul</td>
                    <td>nakul23@gmail.com</td>
                    <td>IIT</td>
               </tr>

          </tbody>
           <tbody>
                <tr >
                    <td>yce04</td>
                    <td>Harshal</td>
                    <td>Harshal5343@gmail.com</td>
                    <td>MIT</td>
               </tr>

          </tbody>

     </table> */}




{/*     
      <Radio />
      <h2> checkboxes</h2>

      <Skills /> */}

      {/* 
          <h2>Controller Component</h2>

          <form action="" method="get">

               <input type="text" onChange={(event)=>setName(event.target.value)} placeholder='Enter First Name' />
                <br/><br/>
               <input type="text" onChange={(event)=>setLastName(event.target.value)} placeholder='Enter Last Name' />
                <br/><br/>
               <input type="text" onChange={(event)=>setEmail(event.target.value)} placeholder='Enter a email' />
                <br/><br/>
                <button value="Submit">Submit</button>
                <button onClick={handleClear} >Clear </button>
               <h2>{name}</h2>
               <h2>{lastname}</h2>
               <h2>{email}</h2>

          </form> */}

      {/* <h2>Get Input Field Value</h2>
    <input type="text" value={val} onChange={(event)=>{setVal(event.target.value)}} placeholder="Enter a User Name"/>
     <br/> <br/>
     <input type='text' value={val2}  placeholder='Enter a Name' onChange={(event)=>{setVal2(event.target.value)}} />

     <h2>{val}</h2>
     <h2>{val2}</h2>
     <button onClick={()=>{setVal("") }} >Clear Value</button><br/><br/>
     <button onClick={()=>{setVal2("")}} >Clear Value2</button>

      <Wrapper color="orange">
           <h2> Wrapper Components</h2>
      </Wrapper>
      <Wrapper color='blue'>
           <h2> Hi, Kartik bro</h2>
      </Wrapper>
      <Wrapper>
           <h2> Hi, Monu bro</h2>
      </Wrapper>
      <Wrapper color='purple'>
           <h2> Hi, React</h2>
      </Wrapper> */}

      {/* <User name={"kartik bhau"}/>
     <User /> */}
    </>
  );
}

export default App;
