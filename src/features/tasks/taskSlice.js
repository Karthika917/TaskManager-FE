import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios'

//get task
export const fetchTasks = createAsyncThunk(
  'task/fetchTasks',
  async () => {
    const response = await axios.get("https://task-manager-server-czh8.onrender.com/tasks")
    return response.data
  }
)

//edit task
export const updatedTasks = createAsyncThunk(
  'task/updatedTasks',
  async ({ id, ...updatedTask }) => {
    const response = await axios.patch(`https://task-manager-server-czh8.onrender.com/tasks/${id}`, updatedTask)
    return response.data
  }
)

// delete task
export const deleteTask = createAsyncThunk(
  'task/deleteTask',
  async (id) => {
    await axios.delete(`https://task-manager-server-czh8.onrender.com/tasks/${id}`)
    return id
  }
)

//add task
export const addTask = createAsyncThunk(
  'task/addTask',
  async (newTask) => {
    const response = await axios.post("https://task-manager-server-czh8.onrender.com/tasks", newTask)
    return response.data
  }
)
const taskSlice = createSlice({
  name: "task",
  initialState: {
    tasks: [],
    pending: false,
    error: ""

  },
  reducers: {

  },
  extraReducers: (builder) => {
    builder.addCase(fetchTasks.pending, (state) => {
      state.pending = true
      state.tasks = []
      state.error = ""
    }),

      builder.addCase(fetchTasks.fulfilled, (state, action) => {
        state.pending = false
        state.tasks = action.payload
        state.error = ""
      }),

      builder.addCase(fetchTasks.rejected, (state, action) => {
        state.pending = false
        state.tasks = []
        state.error = "Something went wrong!"
      }),
      builder.addCase(updatedTasks.pending, (state) => {
        state.pending = true
        state.error = ""
      }),
      builder.addCase(updatedTasks.fulfilled, (state, action) => {
        state.pending = false
        state.error = ""

        const index = state.tasks.findIndex(
          task => task.id === action.payload.id)

        if (index !== -1) {
          state.tasks[index] = action.payload
        }

      }),
      builder.addCase(updatedTasks.rejected, (state) => {
        state.pending = false
        state.error = "Something went wrong while updating"
      }),
      builder.addCase(deleteTask.pending, (state) => {
        state.pending = true
      });

    builder.addCase(deleteTask.fulfilled, (state, action) => {
      state.pending = false

      state.tasks = state.tasks.filter(
        task => task.id !== action.payload
      )

    })

    builder.addCase(deleteTask.rejected, (state) => {
      state.pending = false;
      state.error = "Delete Failed";
    })

    builder.addCase(addTask.pending, (state) => {
      state.pending = true
    })
    builder.addCase(addTask.fulfilled, (state, action) => {
      state.pending = false
      state.tasks.push(action.payload)
    })
    builder.addCase(addTask.rejected, (state) => {
      state.pending = false
      state.error = "Failed to add task"
    })

  }
})

export default taskSlice.reducer 