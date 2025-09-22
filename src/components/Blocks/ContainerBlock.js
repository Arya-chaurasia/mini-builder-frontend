// src/components/Blocks/ContainerBlock.js
import React from "react";
import { useSelector } from "react-redux";
import { selectBlocksByParent } from "../../redux/slices/pageSlice";
import SortableBlock from "../Canvas/SortableBlock";
import DropZone from "../Canvas/DropZone";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";

const ContainerBlock = ({ block }) => {
  const childBlocks = useSelector(state => selectBlocksByParent(state, block.id));
  
  const containerStyle = {
    ...block.styles,
    display: 'flex',
    flexDirection: block.content.layout === 'horizontal' ? 'row' : 'column',
    minHeight: childBlocks.length === 0 ? '100px' : 'auto',
  };

  return (
    <div style={containerStyle} className="border-2 border-dashed border-gray-200 rounded-lg">
      {childBlocks.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
          <div className="text-center">
            <div className="text-2xl mb-2">📦</div>
            <div>Drop blocks here</div>
          </div>
        </div>
      ) : (
        <SortableContext items={childBlocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
          <div className="flex-1 space-y-2">
            <DropZone parentId={block.id} index={0} />
            {childBlocks.map((childBlock, index) => (
              <React.Fragment key={childBlock.id}>
                <SortableBlock block={childBlock} />
                <DropZone parentId={block.id} index={index + 1} />
              </React.Fragment>
            ))}
          </div>
        </SortableContext>
      )}
    </div>
  );
};

export default ContainerBlock;