import React, { useState, useEffect } from 'react'

function ToDoList(){

    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        const savedTasks = localStorage.getItem('tasks');
        if (savedTasks) {
            setTasks(JSON.parse(savedTasks));
        } else {
            setTasks([
                { id: 1, text: "Eat Breakfast", completed: false },
                { id: 2, text: "Take a Shower", completed: false },
                { id: 3, text: "Walk the dog", completed: false }
            ]);
        }
    }, []);

    useEffect(() => {
        if (tasks.length > 0) {
            localStorage.setItem('tasks', JSON.stringify(tasks));
        }
    }, [tasks]);

    function handleInputChange(event){
        setNewTask(event.target.value);
    }

    function handleKeyPress(event){
        if(event.key === 'Enter'){
            addTask();
        }
    }

    function addTask(){
        if(newTask.trim() !== ""){
            const task = {
                id: Date.now(),
                text: newTask,
                completed: false
            };
            setTasks(t => [...t, task]);
            setNewTask("");
        }
    }

    function toggleTask(id){
        setTasks(tasks.map(task => 
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    }

    function deleteTask(id){
        const updatedTasks = tasks.filter(task => task.id !== id);
        setTasks(updatedTasks);
    }

    function editTask(id, newText){
        setTasks(tasks.map(task => 
            task.id === id ? { ...task, text: newText } : task
        ));
    }

    function moveTaskUp(index){
        if(index > 0){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index){
        if(index < tasks.length - 1){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function clearCompleted(){
        setTasks(tasks.filter(task => !task.completed));
    }

    const filteredTasks = tasks.filter(task => {
        if (filter === "active") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    const activeCount = tasks.filter(task => !task.completed).length;
    const completedCount = tasks.filter(task => task.completed).length;

    return(
    <div className="to-do-list">

        <h1>My To-Do List</h1>
        
        <div className="stats">
            <span className="stat">{activeCount} active</span>
            <span className="stat">{completedCount} completed</span>
        </div>

        <div className="input-container">
            <input
                type="text"
                placeholder="Enter a task..."
                value={newTask}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                />
            <button
                className="add-button"
                onClick={addTask}>
                Add Task
            </button>
        </div>

        <div className="filter-buttons">
            <button 
                className={`filter-btn ${filter === "all" ? "active" : ""}`}
                onClick={() => setFilter("all")}>
                All
            </button>
            <button 
                className={`filter-btn ${filter === "active" ? "active" : ""}`}
                onClick={() => setFilter("active")}>
                Active
            </button>
            <button 
                className={`filter-btn ${filter === "completed" ? "active" : ""}`}
                onClick={() => setFilter("completed")}>
                Completed
            </button>
        </div>

        {filteredTasks.length === 0 ? (
            <p className="empty-message">
                {filter === "all" ? "No tasks yet. Add one above!" : 
                 filter === "active" ? "No active tasks!" : 
                 "No completed tasks!"}
            </p>
        ) : (
            <ol>
                {filteredTasks.map((task, index) => 
                    <TaskItem 
                        key={task.id}
                        task={task}
                        index={index}
                        onToggle={toggleTask}
                        onDelete={deleteTask}
                        onEdit={editTask}
                        onMoveUp={moveTaskUp}
                        onMoveDown={moveTaskDown}
                        isFirst={index === 0}
                        isLast={index === filteredTasks.length - 1}
                    />
                )}
            </ol>
        )}

        {completedCount > 0 && (
            <button className="clear-completed" onClick={clearCompleted}>
                Clear Completed
            </button>
        )}

    </div>);
}

function TaskItem({ task, index, onToggle, onDelete, onEdit, onMoveUp, onMoveDown, isFirst, isLast }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.text);

    function handleEdit() {
        if (editText.trim() !== "") {
            onEdit(task.id, editText);
            setIsEditing(false);
        }
    }

    function handleKeyPress(event) {
        if (event.key === 'Enter') {
            handleEdit();
        } else if (event.key === 'Escape') {
            setEditText(task.text);
            setIsEditing(false);
        }
    }

    return (
        <li className={task.completed ? "completed" : ""}>
            <input 
                type="checkbox" 
                checked={task.completed}
                onChange={() => onToggle(task.id)}
                className="checkbox"
            />
            
            {isEditing ? (
                <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={handleKeyPress}
                    onBlur={handleEdit}
                    className="edit-input"
                    autoFocus
                />
            ) : (
                <span className="text" onDoubleClick={() => setIsEditing(true)}>
                    {task.text}
                </span>
            )}
            
            <div className="button-group">
                <button className="edit-button" onClick={() => setIsEditing(!isEditing)}>
                    ✏️
                </button>
                <button className="delete-button" onClick={() => onDelete(task.id)}>
                    🗑️
                </button>
                <button 
                    className="move-button" 
                    onClick={() => onMoveUp(index)}
                    disabled={isFirst}>
                    👆
                </button>
                <button 
                    className="move-button" 
                    onClick={() => onMoveDown(index)}
                    disabled={isLast}>
                    👇
                </button>
            </div>
        </li>
    );
}

export default ToDoList