import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

function AddTodo() {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    dispatch(addTodo(input));
    setInput("");
  };

  return (
    <form onSubmit={addTodoHandler} className="mt-10 flex w-full gap-3">
      <input
        type="text"
        className="flex-1 min-w-0 bg-slate-800 rounded-lg border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 outline-none text-white py-2 px-4"
        placeholder="Enter a Todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        type="submit"
        className="text-white bg-indigo-600 hover:bg-indigo-700 px-6 py-2 rounded-lg transition-colors whitespace-nowrap"
      >
        Add Todo
      </button>
    </form>
  );
}

export default AddTodo;