import React from "react";
import UserAvatar from "./UserAvatar";

const AvtarGroup = ({ maxVisible = 3, avatars }) => {
  return (
    <div className="flex items-center">
      {avatars.slice(0, maxVisible).map((avatar, idx) => {
        return (
          <UserAvatar
            key={idx}
            src={avatar}
            alt={`avatar ${idx}`}
            className="w-9 h-9 border-2 border-white -ml-3 first:ml-0"
          />
        );
      })}
      {avatars.length > maxVisible && (
        <div className="w-9 h-9 flex items-center justify-center bg-blue-50 text-sm font-medium rounded-full border-2 border-white -ml-3">
            +{avatars.length - maxVisible}
        </div>
      )}
    </div>
  );
};

export default AvtarGroup;
