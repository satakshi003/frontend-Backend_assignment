import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [user, setUser] = useState(null);

  // Fetch logged-in user
  const fetchUser = async () => {
    try {
      const res = await API.get("/auth/me");
      setUser(res.data.data);
    } catch (err) {
      navigate("/");
    }
  };

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data.data);
    } catch {
      navigate("/");
    }
  };

  // Create task
  const createTask = async () => {
    if (!title.trim()) return;
    try {
      await API.post("/tasks", { title });
      setTitle("");
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.message || "Error creating task");
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.message || "Error deleting task");
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await API.post("/auth/logout");
      navigate("/");
    } catch {
      alert("Logout failed");
    }
  };

  useEffect(() => {
    fetchUser();
    fetchTasks();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Dashboard</h2>

      {/* User Info Section */}
      <div
        style={{
          marginBottom: "20px",
          padding: "15px",
          background: "#f0f4ff",
          borderRadius: "8px",
        }}
      >
        <h3>Welcome, {user?.username}</h3>
        <p>
          Role:{" "}
          <strong
            style={{
              color: user?.role === "admin" ? "red" : "green",
            }}
          >
            {user?.role}
          </strong>
        </p>

        {user?.role === "admin" && (
          <p style={{ color: "red", fontWeight: "bold" }}>
            You have admin access (can view all tasks)
          </p>
        )}
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        style={{ width: "150px", marginBottom: "20px" }}
      >
        Logout
      </button>

      {/* Add Task Section */}
      <div style={{ marginBottom: "20px" }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New Task"
        />
        <button onClick={createTask} style={{ marginTop: "10px" }}>
          Add Task
        </button>
      </div>

      {/* Tasks List */}
      {tasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        tasks.map((task) => (
          <div
            key={task._id}
            style={{
              background: "white",
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "6px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
            }}
          >
            <span>{task.title}</span>
            <button
              onClick={() => deleteTask(task._id)}
              style={{
                width: "80px",
                background: "#e74c3c",
              }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}