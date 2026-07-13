import './App.css'
import {useCallback, useState} from "react";
import Task from "./components/Task.tsx";

function App() {
    const [tasks, setTasks] = useState<string[]>([]);

    console.log(`App rendered`);

    const deleteTask = useCallback((index: number) => {
        setTasks(prev => {
            const tasksCopy = [...prev];
            tasksCopy.splice(index, 1);
            return tasksCopy;
        });
    }, []);

    const addTask = useCallback(() => {
        setTasks(prev => [...prev, 'New task']);
    }, []);

    const editTask = useCallback((index: number, value: string) => {
        setTasks(prev => {
            const tasksCopy = [...prev];
            tasksCopy[index] = value;
            return tasksCopy;
        });
    }, []);

    return (
        <div className={'field'}>
            <button onClick={addTask} className={'btn new'}>Add Task</button>
            {tasks.map((task, index) => <Task
                position={index}
                remove={deleteTask}
                edit={editTask}
                key={index}
            >{task}
            </Task>)}
        </div>
    )
}

export default App
