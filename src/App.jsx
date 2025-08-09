import { useEffect, useState } from 'react'
import Navigation from './components/Navigation'
import { AiFillDelete } from "react-icons/ai";
import { FaEdit } from "react-icons/fa";
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [input, setinput] = useState("")
  const [todos, settodos] = useState([])

  useEffect(() => {
    let saved = localStorage.getItem("todos")
    if (saved) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      settodos(todos)
    }
  }, [])


  useEffect(() => {

    localStorage.setItem("todos", JSON.stringify(todos));

  }, [todos])


  const handleInput = (e) => {

    setinput(e.target.value);
  }

  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id);
    setinput(t[0].input); // Fixed line
    let newTodos = todos.filter(item => item.id !== id);
    settodos(newTodos);
  };

  const handlesave = () => {
    settodos([...todos, { id: uuidv4(), input, isComplete: false }]);
    setinput("");


  }
  const handleCheckbox = (e, id) => {
    const updatedTodos = todos.map((item) =>
      item.id === id ? { ...item, isComplete: !item.isComplete } : item
    );
    settodos(updatedTodos);

  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    settodos(newTodos);

  }

  return (
    <>
      <Navigation />
      <div className='bg-blue-200 my-10 mx-5 h-[80vh] w-1/2 justify-self-center '>
        <h2 className='p-5 text-lg text-black font-bold'>Add Your Task</h2>
        <div className="todo flex flex-col px-5 py-3 gap-3">

          <input type="text" onChange={handleInput} value={input} className='w-full rounded-md px-1 py-2' />
          <button onClick={handlesave} disabled={input.length <= 1} className=' bg-blue-400 p-1 rounded-md'>save</button>
        </div>
        <div className="todos">
          {todos.map(items => {
            return <div>
            <h2 className='p-5 text-lg text-black font-bold'>Your Todo's</h2>
            
            <div className="eachtodo flex justify-between mx-5 my-3 w-1/2" key={items.id} >
               
              <div className="todo flex gap-2  ">

                <input type="checkbox" onChange={(e) => handleCheckbox(e, items.id)} checked={items.isComplete} />
                <div className={items.isComplete ? "line-through" : ""}>{items.input} </div>
              </div>
              <div className="">
                <button onClick={(e) => handleEdit(e, items.id)} ><FaEdit /></button>
                <button onClick={(e) => handleDelete(e, items.id)}><AiFillDelete /> </button>
              </div>
            </div>
          </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App