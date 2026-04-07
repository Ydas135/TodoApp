import { useState } from 'react'
import { initialTodo } from './data/InicialTodo';
import { TodoList } from './components/todo/todoList';

function App() {
  const [todos, setTodos] = useState(initialTodo);
  
  console.log(todos);
  return (
    <main className='p-10'>
    <h2 className='text-2xl font-bold'>Lista de Tareas</h2>
    <TodoList todos={todos}/>
    </main>
  )
}

export default App;
