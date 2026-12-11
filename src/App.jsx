import {useState} from 'react';

function App() {

  const [data, setData] = useState('');
  const [tasks, setTasks] = useState([]);

  const cardStyle = {
    display: 'flex',
    alignItems:'center',
    gap: '10px',
    justifyContent: 'space-between', 
    padding: '10px 20px'
  }

  const centerAlignDiv = { alignItems:'center', justifySelf: 'center' };

  const loadTasks = (value) => {
    const {id, data, completed} = value;
    return (
    <div key={id} style={{...cardStyle, backgroundColor: '#a9a9f1', margin: 24, borderRadius: '25px'}}>
      <h3 style={{margin: 0, textDecoration: completed ? 'line-through' : 'none', cursor: 'pointer'}} 
        onClick={() => {
          setTasks(prevTasks => prevTasks.map(val => (val.id === id) ? {...val, completed: !val.completed} : val))
        }}>
        {data}
      </h3>
      <button style={{color: 'red', fontWeight: 'bold'}} onClick={() => removeTask(id)}>X</button>
    </div>
    );
  };

  const removeTask = (index) => {
    setTasks(task => task.filter((val) => val.id !== index));
  };

  const addTask = () => {
    if(data.trim() === '') return;
    setTasks(prevTasks => [...prevTasks, {id: Date.now(), data, completed: false}]);
    setData('');
  };

  const inputKeyDown = (e) => {
    if (e.key === 'Enter') {
          addTask();
      }
  };

  return (
    <div style={centerAlignDiv}>
      <h1 style={centerAlignDiv}>To Do - List</h1>
      <label htmlFor='task' style={{fontWeight: 'bold'}}>Enter a Task : &emsp;</label>
      <input name='task' id='task' placeholder='Type a task to add...' value={data} onChange={(e)=>{setData(e.target.value)}} onKeyDown={(e)=> inputKeyDown(e)}/>
      <button onClick={() => addTask()}>Add Task</button>
      <button onClick={() => setTasks([])}>Clear All</button>
      {
        tasks?.length ? 
        tasks.map((val) => loadTasks(val)) : 
        <h3 style={{...cardStyle, backgroundColor: '#a9a9f1', margin: 24, borderRadius: '25px'}}>No Tasks Found.</h3>
      }
    </div>
  )
}

export default App;