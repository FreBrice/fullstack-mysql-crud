import axios from "axios";

export const getTasksRequest = async () =>
    await axios.get('http://localhost:4000/tasks');

export const createTaskRequets = async (task) =>
    await axios.post('http://localhost:4000/tasks', task)

export const deleteTaskRequest = async (id) =>
    await axios.delete(`http://localhost:4000/tasks/${id}`)

export const getTaskRequest = async (id) =>
    await axios.get(`http://localhost:4000/tasks/${id}`)

export const updateTaskRequest = async (id, newfields) =>
    await axios.put(`http://localhost:4000/tasks/${id}`, newfields)

export const toggleTaskDoneRequest = async (id, done) =>
    await axios.put(`http://localhost:4000/tasks/${id}`, {
        done,
    })


