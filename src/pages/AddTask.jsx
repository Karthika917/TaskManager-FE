import React from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { addTask } from '../features/tasks/taskSlice'
import { useState } from 'react'

function AddTask() {


  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [status, setStatus] = useState("")
  const [dueDate, setDueDate] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    const newTask = {
      title,
      description,
      status,
      dueDate
    }

    dispatch(addTask(newTask))
    navigate("/")

  }

  return (
    <>

      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

          <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Add Task
          </h1>

          <form className="space-y-5" onSubmit={handleSubmit}>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title
              </label>
              <input value={title}
                onChange={e => setTitle(e.target.value)}
                type="text"
                placeholder="Enter task title"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Enter task description"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg h-24 resize-none focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select value={status}
                onChange={e => setStatus(e.target.value)}

                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
              >
                <option value="" disabled>
                 Select status
                </option>
                <option value="to-do">To-do</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            {/* dueDate */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">Due Date</label>
              <input value={dueDate} onChange={e => setDueDate(e.target.value)}
                type="date"
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition duration-200"
            >
              Add Task
            </button>

          </form>
        </div>
      </div>
    </>
  )
}

export default AddTask
