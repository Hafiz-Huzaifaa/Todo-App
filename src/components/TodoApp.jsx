import { useState } from 'react'

const TodoApp = () => {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

  const addTodo = () => {
    if (task.trim() === '') return
    setTasks([...tasks, task])
    setTask('')
  }

  const deleteAll=()=>{
    setTasks([])
  }

  return (
    <div className="max-w-[50%] mx-auto mt-16 p-8 bg-gradient-to-b from-blue-50 to-white rounded-3xl shadow-2xl font-sans">
      {/* Title */}
      <h1 className="text-4xl font-extrabold text-center text-blue-700 mb-8 tracking-wide">
        My Todo List
      </h1>

      {/* Input Section */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Enter your task..."
          className="flex-1 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-inner"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button
          onClick={addTodo}
          className="px-5 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-all shadow-lg"
        >
          Add
        </button>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between mb-6">
        <button className="px-5 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-all shadow-md">
          Complete All
        </button>
        <button onClick={deleteAll} className="px-5 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all shadow-md">
          Delete All
        </button>
      </div>

      {/* Task List */}
      <ul className="space-y-4">
        {tasks.map((element, index) => (
          
          <li
            className="flex justify-between items-center p-4 bg-white rounded-2xl border border-gray-200 shadow hover:shadow-lg transition-all"
            key={index}
          >
            {element}
            <div className="flex gap-3">
              <button className="flex justify-center items-center px-7 py-1 border-1 border-blue-500 bg-blue-500 hover:bg-blue-600  text-white rounded-xl">
                Edit
              </button>
              <button className="flex justify-center items-center px-4 py-1 border-1 border-red-500 bg-red-500 hover:bg-red-800 hover:border-red-800 text-white rounded-xl">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoApp
