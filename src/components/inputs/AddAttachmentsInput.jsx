import React, { useState } from "react";
import { HiMiniPlus, HiOutlineTrash } from "react-icons/hi2";
import { LuPaperclip } from "react-icons/lu";

const AddAttachmentsInput = ({ attachments, setAttachments }) => {
  const [option, setOption] = useState("");

  //function to add option
  const handleAddoption = () => {
    if (option.trim()) {
      setAttachments([...attachments, option.trim()]);
      setOption("");
    }
  };

  //function to deleting an option
  const handleDeleteoption = (index) => {
    const updatedArr = attachments.filter((_, idx) => idx !== index);
    setAttachments(updatedArr);
  };
  return (
    <div>
      {attachments.map((item, idx) => {
        return (
          <div key={idx} className="flex justify-between bg-gray-50 border border-gray-100 px-3 py-2 rounded-md mb-3 mt-3">
            <div className="flex-1 flex items-center gap-3 border border-gray-100">
              <LuPaperclip className="text-gray-400" />
              <p className="text-xs text-black">{item}</p>
            </div>

            <button className="cursor-pointer" onClick={() => handleDeleteoption(idx)}>
              <HiOutlineTrash className="text-lg text-red-500" />
            </button>
          </div>
        );
      })}

      <div className="flex items-center gap-5 mt-4">
        <div className="flex-1 flex items-center gap-3 border border-gray-100 rounded-md px-3">
          <LuPaperclip className="text-gray-400" />
          <input
            type="text"
            placeholder="Add File Link"
            value={option}
            onChange={({ target }) => setOption(target.value)}
            className="w-full text-[13px] text-black outline-none bg-white border border-gray-100 px-3 py-2 rounded-md"
          />

          <button className="card-btn text-nowrap" onClick={handleAddoption} onKeyDown={(e) => e.key === "Enter" && handleAddoption()}>
            <HiMiniPlus className="text-lg" /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddAttachmentsInput;
