import { useState, useEffect } from 'react';
import './App.css';
import Auth from './Auth';
import API from './api';

function App() {

    const [tasks, setTasks] = useState([]);
const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');

    try {
        return savedUser && savedUser !== 'undefined'
            ? JSON.parse(savedUser)
            : null;
    } catch (error) {
        return null;
    }
});
    const [isAuthenticated, setIsAuthenticated] = useState(
        !!localStorage.getItem('token')
    );

    const [showForm, setShowForm] = useState(false);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    // FETCH TASKS WHEN USER LOGS IN
    useEffect(() => {
        if (isAuthenticated) {
            fetchTasks();
        }
    }, [isAuthenticated]);

    // GET TASKS FROM MONGODB
    async function fetchTasks() {
        try {
            const response = await API.get('/api/tasks');
            setTasks(response.data.tasks);

        } catch (error) {
            console.error('Error fetching tasks:', error);

            localStorage.removeItem('token');
            setTasks([]);
            setIsAuthenticated(false);
        }
    }

    // ADD NEW TASK
    async function addTask(e) {
        e.preventDefault();

        if (!title.trim()) {
            alert('Please enter a task title');
            return;
        }

        try {
            const response = await API.post('/api/tasks', {
    title,
    description
});

            setTasks(prevTasks => [...prevTasks, response.data.task]);

            setTitle('');
            setDescription('');
            setShowForm(false);

        } catch (error) {
            alert(error.response?.data?.message || 'Failed to add task');
        }
    }

    // DELETE TASK
    async function deleteTask(id) {
        try {
            await API.delete(`/api/tasks/${id}`);

            setTasks(prevTasks =>
                prevTasks.filter(task => task._id !== id)
            );

        } catch (error) {
            alert('Failed to delete task');
        }
    }

    // COMPLETE OR UNDO TASK
    async function toggleTask(task) {
        try {
            const response = await API.put(`/api/tasks/${task._id}`, {
                title: task.title,
                description: task.description,
                completed: !task.completed
            });

            setTasks(prevTasks =>
                prevTasks.map(t =>
                    t._id === task._id ? response.data.task : t
                )
            );

        } catch (error) {
            alert('Failed to update task');
        }
    }

    // AUTHENTICATION CHECK
    if (!isAuthenticated) {
        return (
            <Auth
    onLogin={(loggedInUser) => {
        setUser(loggedInUser);
        setIsAuthenticated(true);
    }}
/>
        );
    }

    const completedTasks = tasks.filter(task => task.completed).length;
    const pendingTasks = tasks.length - completedTasks;

    return (
        <div className="dashboard">

            <aside className="sidebar">

                <h2>TaskFlow</h2>

                <nav>

                    <button onClick={() => window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    })}>
                        🏠 Dashboard
                    </button>

                    <button onClick={() =>
                        document.querySelector('.task-section')
                            ?.scrollIntoView({ behavior: 'smooth' })
                    }>
                        📋 My Tasks
                    </button>

                    <button onClick={() =>
                        alert('Settings page coming soon!')
                    }>
                        ⚙️ Settings
                    </button>

                </nav>

            </aside>

            <main className="main-content">
<header>
    <h1>Welcome Back, {user?.name || 'User'}! 👋</h1>
    <p>Manage your tasks and stay productive.</p>

   <button onClick={() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setTasks([]);
    setIsAuthenticated(false);
}}>
    Logout
</button>
</header>
                <section className="cards">

                    <div className="card">
                        <h3>Total Tasks</h3>
                        <h1>{tasks.length}</h1>
                    </div>

                    <div className="card">
                        <h3>Pending Tasks</h3>
                        <h1>{pendingTasks}</h1>
                    </div>

                    <div className="card">
                        <h3>Completed Tasks</h3>
                        <h1>{completedTasks}</h1>
                    </div>

                </section>

                <section className="task-section">

                    <h2>My Tasks</h2>

                    <button
                        className="add-button"
                        onClick={() => setShowForm(!showForm)}
                    >
                        + Add New Task
                    </button>

                    {showForm && (

                        <form onSubmit={addTask} className="task-form">

                            <input
                                type="text"
                                placeholder="Enter task title"
                                value={title}
                                onChange={e => setTitle(e.target.value)}
                            />

                            <textarea
                                placeholder="Enter task description"
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                            />

                            <button type="submit">
                                Save Task
                            </button>

                        </form>

                    )}

                    <div className="task-list">

                        {tasks.length === 0 ? (

                            <p className="empty-message">
                                No tasks available. Add your first task!
                            </p>

                        ) : (

                            tasks.map(task => (

                                <div className="task-item" key={task._id}>

                                    <div>
                                        <h3>{task.title}</h3>

                                        <p>{task.description}</p>

                                        <p>
                                            Status: {task.completed
                                                ? 'Completed'
                                                : 'Pending'}
                                        </p>
                                    </div>

                                    <div>

                                        <button onClick={() => toggleTask(task)}>
                                            {task.completed ? 'Undo' : 'Complete'}
                                        </button>

                                        <button onClick={() => deleteTask(task._id)}>
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            ))

                        )}

                    </div>

                </section>

            </main>

        </div>
    );
}

export default App;