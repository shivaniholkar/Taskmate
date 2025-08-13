import React from 'react'

export const ShowTask = ({tasklist, setTasklist, task, setTask}) => {

    const handleEdit = (id) => {
        const selectedTask = tasklist.find(todo => todo.id === id);
        setTask(selectedTask);
    }

    const handleDelete = (id) => {
        const updatedTasklist = tasklist.filter(todo => todo.id !== id);
        setTasklist(updatedTasklist);
    }
    

  return (
    <section className='showTask'>
        <div className='head'>
            <div>
                <span className='title'>TODO</span>
                <span className='count'>{tasklist.length}</span>
            </div> 
            <button type='clear' className='clearAll' onClick={() => setTasklist([])}>Clear ALL</button>
        </div>
        <ul>
            {tasklist.map((todo) => (   //todo is random instance to map single obj from tasklist
                <li key={todo.id}>
                    <p>
                        <span>{todo.name}</span>
                        <span>{todo.time}</span>
                    </p>
                    <i onClick= {() => handleEdit(todo.id) } className='bi bi-pencil-square'></i>
                    <i onClick= {() => handleDelete(todo.id)} className='bi bi-trash'></i>
                </li>
            ))}
        </ul>
    </section>
  )
}
