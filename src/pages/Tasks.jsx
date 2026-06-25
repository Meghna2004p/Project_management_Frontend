import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Tasks() {
  const { projectId } = useParams();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchTasks();
  }, [projectId]);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/projects/${projectId}/tasks`
      );

      setTasks(response.data);
    } catch (error) {
      console.log("FETCH ERROR:", error.response?.data);
    }
  };

  const createTask = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/tasks",
        {
          title,
          description,
          project_id: parseInt(projectId),
        }
      );

      console.log(response.data);

      setTitle("");
      setDescription("");

      fetchTasks();
    } catch (error) {
      console.log("CREATE ERROR:", error.response?.data);
      alert(JSON.stringify(error.response?.data));
    }
  };

  const updateStatus = async (taskId, status) => {
    try {
      const response = await axios.put(
        `http://127.0.0.1:8000/tasks/${taskId}/status`,
        {
          status: status,
        }
      );

      console.log("STATUS RESPONSE:", response.data);

      fetchTasks();
    } catch (error) {
      console.log("STATUS ERROR:", error.response?.data);
      alert(JSON.stringify(error.response?.data));
    }
  };

  const deleteTask = async (taskId) => {
    try {
      const response = await axios.delete(
        `http://127.0.0.1:8000/tasks/${taskId}`
      );

      console.log(response.data);

      fetchTasks();
    } catch (error) {
      console.log("DELETE ERROR:", error.response?.data);
      alert(JSON.stringify(error.response?.data));
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Tasks Page</h1>

      <h3>Project ID: {projectId}</h3>

      <hr />

      <h2>Create New Task</h2>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />
      <br />

      <textarea
        placeholder="Task Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />
      <br />

      <button onClick={createTask}>
        Create Task
      </button>

      <hr />

      <h2>All Tasks</h2>

      {tasks.length === 0 ? (
        <p>No Tasks Found</p>
      ) : (
        tasks.map((task) => (
          <div key={task.id}>
            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <p>
              <strong>Status:</strong> {task.status}
            </p>

            <button
              onClick={() =>
                updateStatus(task.id, "In Progress")
              }
            >
              In Progress
            </button>

            <button
              onClick={() =>
                updateStatus(task.id, "Completed")
              }
              style={{ marginLeft: "10px" }}
            >
              Completed
            </button>

            <button
              onClick={() => deleteTask(task.id)}
              style={{
                marginLeft: "10px",
                color: "red",
              }}
            >
              Delete
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default Tasks;