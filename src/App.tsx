
import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import { Construction } from "lucide-react";

type Priority="Urgent" | "Moyenne" | "Base"

type Todo={
  id:number;
  text:string;
  priority:Priority
}

function App() {

  const [input,SetInput]=useState("")
  const [priority,SetPriority]=useState<Priority>("Moyenne")
  const savedTodos=localStorage.getItem("todos")
  const initialTods=savedTodos ? JSON.parse(savedTodos):[]
  const[todos,SetTodos]= useState<Todo[]>(initialTods)
  const [filter,SetFilter]=useState<Priority | "Tous">("Tous")

  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos))

  },[todos])

  function addTodo(){
    if(input.trim()== ""){
      return
    }

    const newTodo:Todo={
      id:Date.now(),
      text:input.trim(),
      priority:priority
    }
    const newTodos=[newTodo,...todos]
    SetTodos(newTodos)
    SetInput("")
    SetPriority("Moyenne")
    console.log(newTodos)
  }
let filterdTodos:Todo[]=[]

if(filter==="Tous"){
  filterdTodos=todos
}
else{
  filterdTodos=todos.filter((todo) => todo.priority===filter)
}

const urgenteCount=todos.filter((t)=> t.priority==="Urgent").length
const mediumCount= todos.filter((t)=>t.priority==="Moyenne").length
const lowCount=todos.filter((t)=>t.priority==="Base").length
const totalCount= todos.length

function deleteTodo(id:number){
  const newTodos = todos.filter((todo)=> todo.id !==id)
  SetTodos(newTodos)
}
const [selectdTodos,SetSelectedTodos]=useState<Set<number>>(new Set())

function toggleSelectedTodo(id:number){
  const newSelected=new Set(selectdTodos)
  if(newSelected.has(id)){
    newSelected.delete(id)
  }else{
    newSelected.add(id)
  }
  SetSelectedTodos( newSelected)
}
function finishSelected(){
  const newTodos= todos.filter((todo)=>{
    if(selectdTodos.has(todo.id)){
      return false
    }else{
      return true
    }
  })
SetTodos(newTodos)
SetSelectedTodos(new Set())

}


   return(
   <div className="flex justify-center px-4">
  <div className="w-full max-w-4xl flex flex-col gap-4 my-10 bg-base-300 p-4 sm:p-5 md:p-6 rounded-2xl">
<div className="flex flex-col sm:flex-row gap-4">
<input type="text" className="input w-full" 
    value={input}    placeholder="ajouter une tache..."
    onChange={(e)=>SetInput(e.target.value)}
    />


<select className="select w-full sm:w-48 bg-base-300"  value={priority}
    onChange={(e)=>SetPriority(e.target.value as Priority)}
>
  <option value="Urgent"> Urgent</option>
  <option value="Moyenne"> Moyenne</option>
  <option value="Base"> Basse</option>
  
</select>
<button className="btn btn-primary w-full sm:w-auto" onClick={addTodo}>ajouter</button>
    </div>

<div className="space-y-2 flex-1 h-fit">
  <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
<div className="flex flex-wrap gap-2">
    <button 
    className={`btn btn-soft text-white  ${filter=== "Tous" ? "btn-primary":""}`}
    onClick={()=>SetFilter("Tous")}
    >
      tous ({totalCount})
    </button>

     <button 
    className={`btn btn-soft text-white  ${filter=== "Urgent" ? "btn-primary":""}`}
    onClick={()=>SetFilter("Urgent")}
    >
      Urgent ({urgenteCount})
    </button>

     <button 
    className={`btn btn-soft text-white  ${filter=== "Moyenne" ? "btn-primary":""}`}
    onClick={()=>SetFilter("Moyenne")}
    >
      Moyenne ({mediumCount}) 
    </button>

 <button 
    className={`btn btn-soft text-white  ${filter=== "Base" ? "btn-primary":""}`}
    onClick={()=>SetFilter("Base")}
    >
     Basse ({lowCount})
    </button>
  </div>

  <button 
  onClick={finishSelected}  
 className="btn btn-primary w-full lg:w-auto"
  disabled={selectdTodos.size==0}>
      finir la selection ({selectdTodos.size})

    </button>
  </div>
  {filterdTodos.length > 0 ?(
    <ul className="divide-y divide-primary/20">
      
      {filterdTodos.map((todo) =>(
       <li  key={todo.id} >

          <TodoItem todo={todo}
          isSelected={selectdTodos.has(todo.id)}
          onDelete={ () =>deleteTodo(todo.id)}
          onToggleSelect={toggleSelectedTodo}
         />
       </li>
      ))}
    </ul>
  ):(<div className="flex justify-center items-center flex-col p-6 text-center">
    <div>
      <Construction strokeWidth={1}  className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 text-primary" />
    </div>
    <p  className="text-sm sm:text-base">aucune tache pour ce filtre</p>


  </div>)
    
  }
  

</div>
    </div>

   </div>  
  )
}
export default App;