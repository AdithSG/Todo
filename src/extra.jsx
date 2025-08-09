

// import { useEffect, useState } from 'react';
// import Navigation from './components/Navigation';
// import { v4 as uuidv4 } from 'uuid';

// function App() {
//   const [input, setInput] = useState("");
//   const [todos, setTodos] = useState([]);

//   // ✅ Load todos from localStorage on first render
//   useEffect(() => {
//   const saved = localStorage.getItem("todos");
//   if (saved) {
//     try {
//       const parsed = JSON.parse(saved);
//       if (Array.isArray(parsed)) {
//         setTodos(parsed);
//       }
//     } catch (err) {
//       console.error("Error parsing todos from localStorage", err);
//     }
//   }
// }, []);

//   // ✅ Save todos to localStorage on any change
//   useEffect(() => {
//      console.log("Todos updated:", todos);
//     localStorage.setItem("todos", JSON.stringify(todos));
//   }, [todos]);

//   // ✅ Handle input change
//   const handleInput = (e) => {
//     setInput(e.target.value);
//   };

//   // ✅ Save new todo
//   const handleSave = () => {
//     if (input.trim().length > 0) {
//       const newTodo = {
//         id: uuidv4(),
//         input: input.trim(),
//         isComplete: false,
//       };
//       setTodos([...todos, newTodo]);
//       setInput("");
//     }
//   };

//   // ✅ Handle delete
//   const handleDelete = (e, id) => {
//     const updatedTodos = todos.filter((item) => item.id !== id);
//     setTodos(updatedTodos);
//   };

//   // ✅ Handle edit
//   const handleEdit = (e, id) => {
//     const toEdit = todos.find((item) => item.id === id);
//     setInput(toEdit.input);
//     const updatedTodos = todos.filter((item) => item.id !== id);
//     setTodos(updatedTodos);
//   };

//   // ✅ Toggle checkbox (completed status)
//   const handleCheckbox = (e, id) => {
//     const updatedTodos = todos.map((item) =>
//       item.id === id ? { ...item, isComplete: !item.isComplete } : item
//     );
//     setTodos(updatedTodos);
//   };

//   return (
//     <>
//       <Navigation />
//       <div className='bg-blue-200 my-10 mx-5 p-5 rounded-xl min-h-[80vh]'>
//         <h2 className='text-2xl font-bold mb-4'>Add Your Task</h2>
//         <div className="todo flex gap-3 mb-6">
//           <input
//             type="text"
//             onChange={handleInput}
//             value={input}
//             className='w-1/3 p-2 rounded border border-gray-400'
//             placeholder='Enter your todo...'
//           />
//           <button
//             onClick={handleSave}
//             className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-blue-300'
//             disabled={input.trim().length < 1}
//           >
//             Save
//           </button>
//         </div>

//         <h3 className='text-xl font-semibold mb-2'>Your Todos</h3>
//         <div className="todos flex flex-col gap-3">
//           {todos.length === 0 && <div>No todos to show.</div>}

//           {todos.map((item) => (
//             <div
//               className="eachtodo flex justify-between items-center bg-white p-3 rounded shadow w-full md:w-1/2"
//               key={item.id}
//             >
//               <div className='flex items-center gap-3'>
//                 <input
//                   type="checkbox"
//                   checked={item.isComplete}
//                   onChange={(e) => handleCheckbox(e, item.id)}
//                 />
//                 <span className={item.isComplete ? "line-through text-gray-500" : ""}>
//                   {item.input}
//                 </span>
//               </div>
//               <div className='flex gap-2'>
//                 <button
//                   className='bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600'
//                   onClick={(e) => handleEdit(e, item.id)}
//                 >
//                   Edit
//                 </button>
//                 <button
//                   className='bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700'
//                   onClick={(e) => handleDelete(e, item.id)}
//                 >
//                   Delete
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// }

// export default App;
