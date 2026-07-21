import { Trash } from "lucide-react";


type Priority="Urgent" | "Moyenne" | "Base"


type Todo={
  id:number;
  text:string;
  priority:Priority
}
type Props={
    todo:Todo
    onDelete:()=> void
    isSelected:boolean
    onToggleSelect:(id:number) => void
}

const TodoItem = ({todo,onDelete,isSelected,onToggleSelect}:Props) => {
  return (
    
    <li className="p-3">
        <div className="flex justify-between items-center">
<div className="flex items-center gap-2 text-white">
    <input type="checkbox" defaultChecked className="checkbox checkbox-primary
    checkbox-sm"
    checked={isSelected}
    onChange={()=> onToggleSelect(todo.id)}
    />
   <span className="text-md font-bold"> 
    <span>  {todo.text}</span>
   </span>
<span
className={`badge badge-sm  
${todo.priority === "Urgent"
     ?"badge-error"
:todo.priority === "Moyenne"
    ?"badge-warning"
    :"badge-success"}`}
>{todo.priority}</span>
</div>
<div>

    <button  className="btn btn-sm btn-error btn-soft "
    onClick={onDelete}>
        <Trash className="w-4 h-4" />
       
    </button>
</div>
        </div>
       

    </li>
   
  )
}

export default TodoItem