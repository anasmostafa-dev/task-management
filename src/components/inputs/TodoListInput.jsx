import React, { useState } from "react";
import { HiMiniPlus, HiOutlineTrash } from "react-icons/hi2";

const TodoListInput = ({ todoList, setTodoList }) => {
  const [option, setOption] = useState("");

  //function to add option
  const handleAddoption = () => {
    if (option.trim()) {
      setTodoList([...todoList, option.trim()]);
      setOption("");
    }
  };

  //function to deleting an option
  const handleDeleteoption = (index) => {
    const updatedArr = todoList.filter((_, idx) => idx !== index);
    setTodoList(updatedArr);
  };
  return (
    <div>
      {todoList.map((item, idx) => {
        return (
          <div
            key={idx}
            className=" flex justify-between bg-gray-50 border border-gray-100 px-3 py-2 rounded-md mb-3 mt-3"
          >
            <div className="flex-1 flex items-center gap-3 border border-gray-100">
              <p className="text-xs text-gray-400 font-semibold mr-2">
                <span className="">{idx < 9 ? `0${idx + 1}` : idx + 1}</span>
              </p>
              {item}
            </div>

            <button
              className="cursor-pointer"
              onClick={() => handleDeleteoption(idx)}
            >
              <HiOutlineTrash className="text-lg text-red-500" />
            </button>
          </div>
        );
      })}

      <div className="flex items-center gap-5 mt-4">
        <input
          className="w-full text-[13px] text-black outline-none bg-white border border-gray-100 px-3 py-2 rounded-md"
          type="text"
          placeholder="Enter Task"
          value={option}
          onChange={({ target }) => setOption(target.value)}
        />

        <button
          onClick={handleAddoption}
          className="card-btn text-nowrap"
          onKeyDown={(e) => e.key === "Enter" && handleAddoption()}
        >
          <HiMiniPlus className="text-lg" /> Add
        </button>
      </div>
    </div>
  );
};

export default TodoListInput;
