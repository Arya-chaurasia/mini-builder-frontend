// src/components/Canvas/SortableBlock.js
import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
//import { TextBlock, ButtonBlock, ImageBlock, CardBlock, ListBlock, DividerBlock } from "../Blocks/BlockSettings";
import ContainerBlock from "../Blocks/ContainerBlock";
import FormBlock from "../Blocks/FormBlock";
import TextBlock from "../Blocks/TextBlock";
import ButtonBlock from "../Blocks/ButtonBlock";
import ImageBlock from "../Blocks/ImageBlock";
import { CardBlock, DividerBlock, ListBlock } from "../Blocks/CardBlock";

const SortableBlock = ({ block, isDragOverlay = false }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ 
    id: block.id,
    data: {
      type: 'block',
      block: block
    }
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const renderBlock = () => {
    try {
      switch (block.type) {
        case "text":
          return <TextBlock block={block} />;
        case "button":
          return <ButtonBlock block={block} />;
        case "image":
          return <ImageBlock block={block} />;
        case "container":
          return <ContainerBlock block={block} />;
        case "form":
          return <FormBlock block={block} />;
        case "divider":
          return <DividerBlock block={block} />;
        case "card":
          return <CardBlock block={block} />;
        case "list":
          return <ListBlock block={block} />;
        default:
          return (
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
              <div className="text-yellow-800 font-medium">Unknown Block Type</div>
              <div className="text-yellow-600 text-sm mt-1">
                Block type "{block.type}" is not supported
              </div>
            </div>
          );
      }
    } catch (error) {
      console.error('Error rendering block:', error);
      return (
        <div className="p-4 bg-red-50 border border-red-200 rounded-md">
          <div className="text-red-800 font-medium">Block Render Error</div>
          <div className="text-red-600 text-sm mt-1">
            Failed to render {block.type} block. Check console for details.
          </div>
        </div>
      );
    }
  };

  // Don't apply drag attributes to drag overlay
  const dragProps = isDragOverlay ? {} : { ...attributes, ...listeners };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...dragProps}
      className={`
        group relative
        ${isDragOverlay ? 'cursor-grabbing' : 'cursor-grab'}
        ${isDragging ? 'z-50' : ''}
      `}
    >
      {/* Block content */}
      <div className="relative">
        {renderBlock()}
        
        {/* Hover indicator - only show when not dragging */}
        {!isDragging && !isDragOverlay && (
          <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-300 rounded-md pointer-events-none transition-colors" />
        )}
        
        {/* Drag handle - only show on hover and when not dragging */}
        {!isDragging && !isDragOverlay && (
          <div className="absolute -left-6 top-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-4 h-6 bg-gray-400 hover:bg-gray-600 rounded-sm cursor-grab flex items-center justify-center">
              <svg width="8" height="12" viewBox="0 0 8 12" className="text-white">
                <circle cx="2" cy="2" r="1" fill="currentColor"/>
                <circle cx="6" cy="2" r="1" fill="currentColor"/>
                <circle cx="2" cy="6" r="1" fill="currentColor"/>
                <circle cx="6" cy="6" r="1" fill="currentColor"/>
                <circle cx="2" cy="10" r="1" fill="currentColor"/>
                <circle cx="6" cy="10" r="1" fill="currentColor"/>
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SortableBlock;