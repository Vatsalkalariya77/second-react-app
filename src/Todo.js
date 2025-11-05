import React, { useState } from "react";
import "./Todo.css";

export default function Todo() {
  const stages = ["Todo", "In Progress", "Done"];
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  // Add new task
  const addTask = () => {
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), text, stage: 0 }]);
    setText("");
  };

  // Move task forward/backward
  const moveTask = (id, step) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, stage: Math.min(2, Math.max(0, task.stage + step)) } : task
    ));
  };

  // Delete task
  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));

  return (
    <div className="app-container">
      <h1>Easy Todo App</h1>

      <div className="add-task">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addTask()}
          placeholder="Add task..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="stages">
        {stages.map((stage, i) => (
          <div key={i} className="stage">
            <h2>{stage}</h2>
            {tasks.filter(t => t.stage === i).map(t => (
              <div key={t.id} className="task-item">
                <span>{t.text}</span>
                <div className="task-buttons">
                  <button onClick={() => moveTask(t.id, -1)} disabled={t.stage === 0}>◀</button>
                  <button onClick={() => moveTask(t.id, 1)} disabled={t.stage === 2}>▶</button>
                  <button onClick={() => deleteTask(t.id)}>✕</button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}






