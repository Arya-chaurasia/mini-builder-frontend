// src/pages/Canvas/DropZone.js
import React from 'react';
import { useDroppable } from '@dnd-kit/core';

const DropZone = ({ index, parentId = null, className = '', label = "Drop block here" }) => {
  const { isOver, setNodeRef } = useDroppable({
    id: `dropzone-${parentId || 'root'}-${index}`,
    data: {
      type: 'dropzone',
      index,
      parentId,
    },
  });

  return (
    <div
      ref={setNodeRef}
      className={`
        transition-all duration-200 ease-in-out
        ${isOver 
          ? 'h-12 bg-blue-100 border-2 border-dashed border-blue-400 rounded-lg' 
          : 'h-2 bg-transparent border-2 border-dashed border-transparent hover:border-gray-300 hover:h-8 rounded-lg'
        }
        ${className}
      `}
    >
      {isOver && (
        <div className="flex items-center justify-center h-full">
          <span className="text-blue-600 text-sm font-medium">{label}</span>
        </div>
      )}
    </div>
  );
};

export default DropZone;