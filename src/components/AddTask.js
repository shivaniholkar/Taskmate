import React from 'react'

export const AddTask = ({tasklist, setTasklist, task, setTask}) => {

    const handleSubmit = (e) => {
        e.preventDefault();  // prevents reload

        if(task.id) {
            const date = new Date();
            const updatedTasklist = tasklist.map((todo) => (
                todo.id === task.id ? {id: task.id, name: task.name, time:`${date.toLocaleTimeString()} ${date.toLocaleDateString()}` }: todo
            ));
            setTasklist(updatedTasklist);
            setTask({});
        }
        else {
            const date = new Date();
            const newTask = {
            id: date.getTime(), //id should be unique to added time in Mili sec
            name: e.target.task.value,   //task is the name of input field
            time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`  //local time and loal date
        }  
        setTasklist([...tasklist, newTask]);
        setTask({});
        }
    }

  return (
    <section className='addTask'>
        <form onSubmit={handleSubmit} >
            <input type='text' placeholder='add task' name="task" value={task.name || ""} onChange={(e) => setTask({...task, name:e.target.value})} autoComplete='off' autoFocus maxLength={25}></input>
            <button type="submit">{task.id ? "Update" : "Add"}</button>
        </form>

    </section>
  )
}
