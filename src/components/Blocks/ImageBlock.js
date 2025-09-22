// src/components/Blocks/ImageBlock.js
import React from "react";

const ImageBlock = ({ block }) => {
  const src = block.content?.src || "https://via.placeholder.com/400x200?text=Image";
  return (
    <div>
      <img src={src} alt={block.content?.alt || ""} style={block.styles} className="max-w-full h-auto" />
    </div>
  );
};

export default ImageBlock;
