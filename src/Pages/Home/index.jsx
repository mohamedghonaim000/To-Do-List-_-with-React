import { useState } from "react";
import ListItem from "../../Components/ListItem";

export default function Home() {
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask() {
    if (text) {
      text.trim();
      setTasks([...tasks, { id: Date.now(), text: text, done: false }]);
    }
    setText("")
  }

  function deleteTask(id){
    const newTaskArr = tasks.filter(task=>task.id!=id)
    setTasks(newTaskArr)
  }

  function completeTask(id){
    const newTaskArr = tasks.map((task)=>task.id===id?{...task , done:true}:task)
    setTasks(newTaskArr)
  }

  return (
    <div className="bg-slate-900 h-screen w-full flex justify-center items-center">
      <div className="bg-slate-800 w-125 p-6 rounded-2xl shadow-xl">
        <h1 className="text-2xl font-bold text-amber-400 mb-4 text-center">
          To-Do List
        </h1>

        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add new task..."
          className="w-full p-2 rounded-lg bg-slate-700 text-slate-200 placeholder-slate-400 outline-none focus:ring-2 focus:ring-amber-400"
        />

        <button
          className="w-full mt-4 bg-amber-500 hover:bg-amber-600 text-black py-2 rounded-lg font-semibold transition"
          onClick={addTask}
        >
          Add Task
        </button>
        {tasks.length!=0?<h2 className="text-xl font-semibold text-amber-400 my-5 ">Taskes:</h2>:""}
        {/* ul  */}
        <ul className="list bg-base-100 rounded-box shadow-md">
          {tasks.map((task) => (
            <ListItem task={task} handelDelete={deleteTask} handelComplete={completeTask} key={task.id}/>
          ))}
        </ul>
      </div>
    </div>
  );
}
