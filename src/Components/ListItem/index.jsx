import React from 'react'

export default function ListItem({task , handelDelete , handelComplete}) {
  return (
    <>
    <li className="list-row flex justify-between items-center">
            <div>
              <div className={task.done ? "line-through opacity-50" : ""}>{task.text}</div>
            </div>
            <div className="btns">
              <button className="btn w-24 mt-4 bg-amber-500 hover:bg-amber-600 text-black py-2 rounded-lg font-semibold transition"onClick={()=>handelComplete(task.id)}>
              Complete
            </button>
             <button className="btn w-24 mt-4 ml-2.5 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold transition" onClick={()=>handelDelete(task.id)}>
              Delete
            </button>
            </div>
           
          </li>
    </>
  )
}
