// src/pages/EditorPage.js
import React, { useEffect, useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  DndContext,
  rectIntersection,
  useSensor,
  useSensors,
  PointerSensor,
  KeyboardSensor,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates, arrayMove } from "@dnd-kit/sortable";
import useSocket from "../utils/useSocket";
import {
  addBlock,
  reorderBlocks,
  getDefaultContent,
  getDefaultStyles,
} from "../redux/slices/pageSlice";
import Sidebar from "./Sidebar";
import Canvas from "./Canvas/Canvas";
import BlockSettings from "./Blocks/BlockSettings";
import { createBlock } from "../apis/pageApi";

export default function EditorPage() {
  const [currentPageId, setCurrentPageId] = useState(null);
  const dispatch = useDispatch();
  const socket = useSocket();
  const blocks = useSelector((s) => s.page.blocks);

  // Filter top-level blocks (not nested in containers)
  const topLevelBlocks = blocks.filter((block) => !block.parentId);

  // Set up sensors for the main DndContext
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = useCallback((event) => {
    console.log(
      "Global drag started:",
      event.active.id,
      event.active.data.current
    );
  }, []);

  const handleDragEnd = useCallback(
    (event) => {
      const { active, over } = event;
      console.log("Global drag ended:", {
        activeId: active.id,
        overId: over?.id,
        activeData: active.data.current,
        overData: over?.data.current,
      });

      if (!over) return;

      // Handle dragging from sidebar
      if (active.data.current?.source === "sidebar") {
        const blockType = active.data.current.type;
        let insertIndex = undefined;
        let parentId = null;

        // Determine where to insert based on drop target
        if (over.data.current?.type === "block") {
          const targetBlockIndex = topLevelBlocks.findIndex(
            (b) => b.id === over.id
          );
          insertIndex = targetBlockIndex + 1;
        } else if (over.data.current?.type === "container") {
          parentId = over.id;
        } else if (over.data.current?.type === "dropzone") {
          insertIndex = over.data.current.index;
          parentId = over.data.current.parentId;
        }

        console.log("Adding block:", { blockType, insertIndex, parentId });

        const createBlockWithAPI = async (type) => {
          // Add locally first for immediate UI
          dispatch(addBlock(type));
          try {
            const blockData = {
              type,
              content: getDefaultContent(type),
              styles: getDefaultStyles(type),
              pageId: currentPageId,
              // You need to track this
              order: blocks.length,
              parent: null,
            };
            const result = await createBlock(blockData);
            if (result?.success) {
              console.log("Block saved to database");
            }
          } catch (error) {
            console.error("Failed to save block:", error);
          }
        };

        createBlockWithAPI(blockType);

        if (socket?.emitPageUpdate) {
          // Get updated blocks after dispatch
          setTimeout(() => {
            const currentBlocks = blocks;
            socket.emitPageUpdate(currentBlocks);
          }, 0);
        }
        return;
      }

      // Handle reordering existing blocks
      if (active.id !== over.id) {
        const oldIndex = topLevelBlocks.findIndex((b) => b.id === active.id);
        const newIndex = topLevelBlocks.findIndex((b) => b.id === over.id);
        if (oldIndex !== -1 && newIndex !== -1) {
          const newBlocks = arrayMove(topLevelBlocks, oldIndex, newIndex);
          dispatch(reorderBlocks(newBlocks));
          if (socket?.emitPageUpdate) {
            socket.emitPageUpdate(newBlocks);
          }
        }
      }
    },
    [blocks, topLevelBlocks, dispatch, socket, currentPageId]
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={rectIntersection}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="h-screen flex">
        <Sidebar socket={socket} />
        <Canvas socket={socket} />
        <BlockSettings />
      </div>
    </DndContext>
  );
}