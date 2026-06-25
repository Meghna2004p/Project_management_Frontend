import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/projects"
      );

      setProjects(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createProject = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://127.0.0.1:8000/projects",
        {
          title,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Project Created Successfully");

      setTitle("");
      setDescription("");

      fetchProjects();
    } catch (error) {
      console.log(error.response?.data);
      alert("Failed to create project");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Projects Dashboard</h1>

      <h3>Create New Project</h3>

      <input
        type="text"
        placeholder="Project Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />
      <br />

      <textarea
        placeholder="Project Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />
      <br />

      <button onClick={createProject}>
        Create Project
      </button>

      <hr />

      <h2>All Projects</h2>

      {projects.map((project) => (
        <div key={project.id}>
          <h3>{project.title}</h3>

          <p>{project.description}</p>

          <p>
            <strong>Project ID:</strong> {project.id}
          </p>

          <button
            onClick={() =>
              navigate(`/tasks/${project.id}`)
            }
          >
            View Tasks
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Projects;