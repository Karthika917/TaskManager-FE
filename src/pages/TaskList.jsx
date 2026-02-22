import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTasks, deleteTask } from '../features/tasks/taskSlice';
import { Link } from 'react-router-dom';

function TaskList() {
  const dispatch = useDispatch();
  const { pending, tasks, error } = useSelector((state) => state.taskReducer);

  useEffect(() => {
    dispatch(fetchTasks())
  }, [])

  return (
    <div className="min-h-screen bg-green-100 p-4">
      <div className="flex justify-between items-center mb-6 max-w-md mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 ">
          Task Manager
        </h2>

        <Link
          to="/addtask"
          className="bg-green-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-green-700 transition duration-200"
        >
          + Add Task
        </Link>
      </div>

      {pending && <p className="text-center text-gray-600">Loading tasks...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {tasks?.length === 0 && !pending && <p className="text-center text-gray-500">No tasks available.</p>}

      {tasks?.map(task => (
        <div
          key={task.id}
          className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center mb-4"
        >
          {/* Task Details */}
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-800">{task.title}</h3>
            <p className="text-gray-600 mt-1">{task.description}</p>
            <p
              className={`text-sm mt-2 ${task.status === 'pending'
                  ? 'text-red-500 font-semibold'
                  : task.status === 'completed'
                    ? 'text-green-600 font-semibold'
                    : 'text-gray-500 font-semibold'
                }`}
            >
              Due: {task.dueDate || 'No due date'}
            </p>

          </div>

          {/* Status & Buttons */}
          <div className="flex flex-col md:flex-row md:items-center md:space-x-3 mt-3 md:mt-0">
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium
                ${task.status === 'to-do' ? 'bg-yellow-100 text-yellow-800' : ''}
                ${task.status === 'pending' ? 'bg-red-100 text-red-800' : ''}
                ${task.status === 'completed' ? 'bg-green-100 text-green-800' : ''} mb-2 md:mb-0`}
            >
              {task.status}
            </span>
            <button className="px-3 py-1 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition mb-2 md:mb-0">
              <Link to={`/edittask/${task.id}`}>Edit </Link>
            </button>
            <button className="px-3 py-1 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-500 transition" onClick={() => dispatch(deleteTask(task.id))}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
