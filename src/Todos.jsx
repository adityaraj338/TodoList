import React, { useState } from "react";

const Todos = () => {
    function handleclick(){
        alert("Add Your List....")
    }
    const [initial, setInitial] =useState();
    const  [data ,setData] = useState([]);
    
       const getInput =(event)=>{
      
       setInitial(event .target.value);
       }

       const getData =() =>{
        let store =[...data, initial]
        setData(store);
        setInitial("")

       }
      
       const handleEdit = (id) => {
       const updatedText = prompt("Edit your task:");

      if (updatedText !== null && updatedText !== "") {
      const updateData = data.map((cur, index) => {
      if (index === id) {
        return updatedText;
      }
       return cur;
       });
      setData(updateData);
       }
       };
      
      
       const deleteTask =(index) =>{
       
        let filterData =data.filter((curElem, id) =>{
          return id!= index
        })
        setData(filterData)
       }
      return (
       <>
      <h1>My Todo List</h1>
      <div className="container">
       <div className="taskInput"><input type='text' placeholder="Enter your task" value={initial} onChange={getInput}/>
        <button onClick={getData}>Add</button>
       </div>
       {data .map((curVal, index)=>{
        return(
      <div className="taskData" key={index}>
       <p>{curVal}</p>
       <i id="deleteIcon" onClick={() =>deleteTask(index)} className="fa-solid fa-trash"></i>
       <button  className='editButton'onClick={()=>handleEdit(index)}>edit</button>
       </div>
        )
       })} 
       </div>
    </>
  );
}

export default Todos;