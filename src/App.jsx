import { useState } from 'react'
import { initialTodo } from './data/InicialTodo';
import { TodoList } from './components/todo/todoList';
import { TodoInput } from './components/todo/todoInput';

function App() {
  const [todos, setTodos] = useState(initialTodo);
  const AddTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text
    }

  setTodos([...todos, newTodo]);
  };
  console.log(todos);
  return (
    <main className='p-10'>
      <h2 className='text-2xl font-bold'>Crea un TODO</h2>
      <TodoInput onAdd={AddTodo}/>
    <h2 className='text-2xl font-bold'>Lista de Tareas</h2>
    <TodoList todos={todos}/>
    </main>
  )
}

export default App;
