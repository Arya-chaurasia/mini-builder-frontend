// src/components/Blocks/TextBlock.js
import React from "react";

const TextBlock = ({ block }) => {
  const text = block.content?.text || "Edit me..";
  const tag = block.content?.tag || "p";
  
  // Use the tag as the element type
  const Element = tag;
  
  return (
    <div style={block.styles}>
      <Element 
        contentEditable 
        suppressContentEditableWarning 
        className="min-h-[40px] outline-none"
        dangerouslySetInnerHTML={{ __html: text }}
      />
    </div>
  );
};

export default TextBlock;