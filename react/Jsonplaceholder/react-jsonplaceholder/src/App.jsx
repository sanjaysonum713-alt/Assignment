import React, { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState([]);
  const [todos, setTodos] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch users when the app loads
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Failed to fetch users");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Fetch todos when a user is selected
  useEffect(() => {
    if (!selectedUser) return;
    const fetchTodos = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/users/${selectedUser}/todos`
        );
        if (!res.ok) throw new Error("Failed to fetch todos");
        const data = await res.json();
        setTodos(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, [selectedUser]);

  return (
    <div className="container">
      <h1>👥 Users and To-Dos</h1>

      {/* Loading State */}
      {loading && <p className="loading">⏳ Loading...</p>}

      {/* Error State */}
      {error && <p className="error">❌ {error}</p>}

      {/* Users List */}
      {!loading && !error && (
        <div className="users">
          <h2>Users</h2>
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                <button
                  className={`user-btn ${
                    selectedUser === user.id ? "active" : ""
                  }`}
                  onClick={() => setSelectedUser(user.id)}
                >
                  {user.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* To-dos List */}
      {!loading && !error && selectedUser && (
        <div className="todos">
          <h2>To-Dos for {users.find((u) => u.id === selectedUser)?.name}</h2>
          <ul>
            {todos.map((todo) => (
              <li
                key={todo.id}
                className={todo.completed ? "completed" : ""}
              >
                {todo.title}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
