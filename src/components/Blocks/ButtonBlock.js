// src/components/Blocks/ButtonBlock.js
import React from "react";

const ButtonBlock = ({ block }) => {
  const label = block.content?.label || "Button";
  return (
    <div>
      <button style={block.styles} className="px-4 py-2 rounded border">
        {label}
      </button>
    </div>
  );
};

export default ButtonBlock;
