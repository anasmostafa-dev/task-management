import React, { useState } from "react";
import { FaUser } from "react-icons/fa";

const UserAvatar = ({ src, alt = "User avatar", className = "" }) => {
  const [imageFailed, setImageFailed] = useState(false);

  if (!src || imageFailed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center overflow-hidden rounded-full bg-slate-200 text-slate-500 ${className}`}
      >
        <FaUser className="h-1/2 w-1/2" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setImageFailed(true)}
      className={`rounded-full object-cover ${className}`}
    />
  );
};

export default UserAvatar;
