import API from "../services/api";
import React, { useState } from "react";

function TaskList({ tasks, refresh }) {

  const toggleStatus = async (task) => {
    await API.put(`/${task._id}`, {
      ...task,
      status: task.status === "Pending" ? "Completed" : "Pending"
    });
    refresh();
  };

  const deleteTask = async (id) => {
    await API.delete(`/${id}`);
    refresh();
  };

  const [editingTask, setEditingTask] = useState(null);
  const [updatedData, setUpdatedData] = useState({
  title: "",
  description: ""
  });

  const handleEdit = (task) => {
  setEditingTask(task._id);
  setUpdatedData({
    title: task.title,
    description: task.description
  });
  };
  
  const saveUpdate = async (id) => {
  await API.put(`/${id}`, updatedData);
  setEditingTask(null);
  refresh();
  };

{tasks.map(task => (
  <div key={task._id}>

    {editingTask === task._id ? (
      <>
        <input
          value={updatedData.title}
          onChange={(e) =>
            setUpdatedData({ ...updatedData, title: e.target.value })
          }
        />
        <input
          value={updatedData.description}
          onChange={(e) =>
            setUpdatedData({ ...updatedData, description: e.target.value })
          }
        />

        <button onClick={() => saveUpdate(task._id)}>
          Save
        </button>

        <button onClick={() => setEditingTask(null)}>
          Cancel
        </button>
      </>
    ) : (
      <>
        <h3>{task.title}</h3>
        <p>{task.description}</p>
        <p>{task.status}</p>

        <button onClick={() => toggleStatus(task)}>
          Toggle Status
        </button>

        <button onClick={() => handleEdit(task)}>
          Edit
        </button>

        <button onClick={() => deleteTask(task._id)}>
          Delete
        </button>
      </>
    )}

  </div>
))}

}

export default TaskList;