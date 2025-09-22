
import React from "react";

const TextBlock = ({ block }) => {
  const text = block.content?.text || "Edit me..";
  const tag = block.content?.tag || "p";
  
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