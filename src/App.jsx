import React, { useState } from 'react'
import "./App.css"

function App() {
  const [students, setStudents]=useState([
    {
      id:1,
      name:"pavan",
      age:23,
      location:"hyd"
    },
    {
      id:2,
      name:"shruthi",
      age:22,
      location:"hyd"
    },
    {
      id:3,
      name:"jathin",
      age:23,
      location:"vijaywada"
    },
    {
      id:4,
      name:"yoshu",
      age:2,
      locati4on:"vijaywada"
    },
    {
      id:5,
      name:"prudhvi",
      age:24,
      location:"hyd"
    },
    {
      id:6,
      name:"soumya",
      age:22,
      location:"hyd"
    },
    {
      id:7,
      name:"ajay",
      age:22,
      location:"vizag"
    },
    {
      id:8,
      name:"prashanth",
      age:22,
      location:"rajampet"
    },
    {
      id:9,
      name:"anushakar",
      age:22,
      location:"kurnool"
    },
    {
      id:10,
      name:"shivani",
      age:22,
      location:"hyd"
    }
  ])
  const[list,setList] = useState(students)
  const search = (name)=>{
    setList(students.filter((stu)=>stu.name.toLowerCase().includes(name.toLowerCase())))
  }
  if(list.length!=0){
    return(
      <>
        <div id='parent'>
        <h1>StudentFinder</h1>
        <input type="text" placeholder='search student by name' 
        onInput={(event)=>{search(event.target.value)}}
        />
          <table>
            <thead>
            <tr>
              <th>RollNo</th>
              <th>name</th>
              <th>age</th>
              <th>location</th>
            </tr>

            </thead>
            <tbody>
            {list.map((stu,index)=>
              <tr key={index}>
                <td>{stu.id}</td>
                <td>{stu.name}</td>
                <td>{stu.age}</td>
                <td>{stu.location}</td>

              </tr>
           )}

            </tbody>
          </table>
        </div>
      </>
    )
  }
  else{
    return(
      <>
        <div id="parent">
        <h1>StudentFinder</h1>
        <input type="text" placeholder='search student by name'
        onInput={(event)=>{search(event.target.value)}}
        />

        </div>
      </>
    );
  }
}

  

export default App