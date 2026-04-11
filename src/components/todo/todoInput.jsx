import { useState } from "react"; 

export const TodoInput = ({ onAdd }) => {
    const [inputValue, setInputValue] = useState("");
    const handleClick = () => {
        if(inputValue.trim() === "") return;
        onAdd(inputValue);
        setInputValue("");
    }
  return (
    <div className="flex gap-4 flex-col">
      <input 
      type="text" 
      value={inputValue} 
      onChange={(e) => setInputValue(e.target.value)}
      placeholder="Agrega un TODO" 
      className="border px-2 w"
      />
      <button 
      onClick={handleClick} 
      className="bg-black text-white p-4 rounded-2xl w-3xs">Agregar todo</button>
    </div>
  )
}
