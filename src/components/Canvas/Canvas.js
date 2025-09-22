import React, { useState, useCallback, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  addBlock,
  reorderBlocks,
  selectBlock,
  clearSelection,
  updateTitle,
  duplicateBlock,
  removeBlock,
  setPageId,
  getDefaultContent,
  getDefaultStyles,
} from "../../redux/slices/pageSlice";
import {
  DndContext,
  rectIntersection,
  DragOverlay,
  useSensor,
  useSensors,
  PointerSensor,
  KeyboardSensor,
  useDroppable,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import SortableBlock from "./SortableBlock";
import DropZone from "./DropZone";
import { createPortal } from "react-dom";
import { createBlock, createPage, updatePage } from "../../apis/pageApi";

const Canvas = ({ socket }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const blocks = useSelector((s) => s.page.blocks);
  const selectedBlockId = useSelector((s) => s.page.selectedBlockId);
  const title = useSelector((s) => s.page.title);
  const currentPageId = useSelector((s) => s.page.id);
  console.log(currentPageId, "currentPageIdcurrentPageIdcurrentPageIdcurrentPageId");
  const [activeId, setActiveId] = useState(null);
  const [overId, setOverId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null); // 'success', 'error', or null
  const { isOver: isOverEmpty, setNodeRef: setEmptyDropRef } = useDroppable({
    id: "empty-canvas",
    data: { type: "dropzone", index: 0 },
  });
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

  useEffect(() => {
    const savedId = localStorage.getItem("pageId");
    if (savedId) {
      dispatch(setPageId(savedId));
    }
  }, [dispatch]);

  // Filter top-level blocks (not nested in containers)
  const topLevelBlocks = blocks.filter((block) => !block.parentId);

  const handleDragStart = useCallback((event) => {
    console.log("Drag started:", event.active.id, event.active.data.current);
    setActiveId(event.active.id);
  }, []);

  const handleDragOver = useCallback((event) => {
    setOverId(event.over?.id || null);
  }, []);

  const handleAddAndPersist = async (blockType, parentId = null, insertIndex = undefined) => {
    try {
      let pageId = currentPageId;
      console.log("Adding block:", { blockType, parentId, pageId });
      // // Step 1: If no page exists yet, create it first
      // if (!pageId) {
      // const pageRes = await createPage({ title: title || "Untitled Page" });
      // pageId = pageRes.data._id;
      // dispatch(setPageId(pageId));
      // }
      // Step 2: Create the block in backend
      const blockRes = await createBlock({
        type: blockType,
        parentId,
        pageId,
        content: getDefaultContent(blockType),
        styles: getDefaultStyles(blockType),
        order: blocks.length,
      });
      const newBlock = blockRes.data;
      const blockForRedux = {
        id: newBlock._id || newBlock.id,
        type: newBlock.type,
        styles: newBlock.styles,
        content: newBlock.content,
        parentId: newBlock.parentId,
        order: newBlock.order,
      };
      if (insertIndex !== undefined) {
        const newBlocks = [...blocks];
        newBlocks.splice(insertIndex, 0, blockForRedux);
        dispatch(reorderBlocks(newBlocks));
      } else {
        // Add to the end
        const updatedBlocks = [...blocks, blockForRedux];
        dispatch(reorderBlocks(updatedBlocks));
      }
      dispatch(selectBlock(blockForRedux.id));
      // if (socket) {
      //   socket.emit("page:update", {
      //     pageId,
      //     blocks: [...blocks, blockForRedux],
      //   });
      // }
      return blockForRedux;
    } catch (err) {
      console.error("Error in handleAddAndPersist:", err);
      throw err;
    }
  };

  const handleSave = async (status = "draft") => {
    if (!currentPageId) {
      console.error("No page ID to save");
      return;
    }
    setIsSaving(true);
    setSaveStatus(null);
    try {
      const updateData = { title, blocks, status };
      const result = await updatePage(currentPageId, updateData);

      setSaveStatus("success");

      setTimeout(() => setSaveStatus(null), 3000);
    } catch (error) {
     
      setSaveStatus("error");
      setTimeout(() => setSaveStatus(null), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  const handlePreview = () => {
    if (currentPageId) {
      // Open preview in new tab
      window.open(`/preview/${currentPageId}`, "_blank");
    } else {
      console.error("No page ID for preview");
    }
  };

  const handleDragEnd = useCallback(
    async (event) => {
      const { active, over } = event;
      console.log("Drag ended:", {
        activeId: active.id,
        overId: over?.id,
        activeData: active.data.current,
        overData: over?.data.current,
      });
      setActiveId(null);
      setOverId(null);
      if (!over) return;
      // --- Case 1: Dragging new block from sidebar ---
      if (active.data.current?.source === "sidebar") {
        const blockType = active.data.current.type;
        let insertIndex = undefined;
        let parentId = null;
        // Determine where to insert based on drop target
        if (over.data.current?.type === "block") {
          const targetBlockIndex = topLevelBlocks.findIndex((b) => b.id === over.id);
          insertIndex = targetBlockIndex + 1;
        } else if (over.data.current?.type === "container") {
          parentId = over.id;
        } else if (over.data.current?.type === "dropzone") {
          insertIndex = over.data.current.index;
          parentId = over.data.current.parentId;
        }
        await handleAddAndPersist(blockType, parentId, insertIndex);
        return;
      }
      // --- Case 2: Reordering existing blocks ---
      if (active.id !== over.id) {
        const oldIndex = topLevelBlocks.findIndex((b) => b.id === active.id);
        const newIndex = topLevelBlocks.findIndex((b) => b.id === over.id);
        if (oldIndex !== -1 && newIndex !== -1) {
          const newBlocks = arrayMove(topLevelBlocks, oldIndex, newIndex);
          dispatch(reorderBlocks(newBlocks));
          // if (socket) {
          // socket.emit("page:update", {
          // pageId: currentPageId,
          // blocks: newBlocks,
          // });
          // }
        }
      }
    },
    [blocks, topLevelBlocks, dispatch, socket, currentPageId, handleAddAndPersist]
  );

  const handleCanvasClick = (e) => {
    // Clear selection when clicking empty canvas area
    if (e.target === e.currentTarget) {
      dispatch(clearSelection());
    }
  };

  const getActiveBlock = () => {
    if (!activeId) return null;
    return blocks.find((b) => b.id === activeId);
  };

  const getSaveButtonText = () => {
    if (isSaving) return "Saving...";
    if (saveStatus === "success") return "Saved ✓";
    if (saveStatus === "error") return "Error ✗";
    return "Save Draft";
  };

  const getPublishButtonText = () => {
    if (isSaving) return "Publishing...";
    if (saveStatus === "success") return "Published ✓";
    if (saveStatus === "error") return "Error ✗";
    return "Publish";
  };

  return (
    <main className="flex-1 bg-gray-50 overflow-auto" onClick={handleCanvasClick}>
      {/* Canvas Header */}
      <div className="bg-white border-b px-6 py-4 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <input
              type="text"
              value={title}
              onChange={(e) => dispatch(updateTitle(e.target.value))}
              className="text-xl font-semibold bg-transparent border-none outline-none focus:bg-gray-50 px-2 py-1 rounded"
              placeholder="Page Title"
            />
            <div className="text-sm text-gray-500 mt-1"> {blocks.length} blocks </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handlePreview}
              disabled={!currentPageId}
              className="px-4 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Preview
            </button>
            <button
              onClick={() => handleSave("draft")}
              disabled={isSaving || !currentPageId}
              className={`px-4 py-2 text-sm rounded-md transition-colors ${
                saveStatus === "success"
                  ? "bg-black text-white"
                  : saveStatus === "error"
                  ? "bg-red-600 text-white"
                  : "bg-black text-white hover:bg-blue-700"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {getSaveButtonText()}
            </button>
            <button
              onClick={() => handleSave("published")}
              disabled={isSaving || !currentPageId}
              className={`px-4 py-2 text-sm rounded-md transition-colors ${
                saveStatus === "success"
                  ? "bg-black text-white"
                  : saveStatus === "error"
                  ? "bg-red-600 text-white"
                  : "bg-black text-white hover:bg-green-700"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {getPublishButtonText()}
            </button>
          </div>
          <button
            onClick={async () => {
              try {
                const res = await createPage({ title: "Untitled Page" });
                dispatch(setPageId(res.data._id));
                localStorage.setItem("pageId", res.data._id);
                // optional
              } catch (err) {
                console.error("Error creating page:", err);
              }
            }}
            disabled={!!currentPageId}
            className={`px-4 py-2 rounded-md text-white ${
              currentPageId ? "bg-gray-400 cursor-not-allowed" : "bg-purple-600 hover:bg-purple-700"
            }`}
          >
            {currentPageId ? "Page Created" : "New Page"}
          </button>
        </div>
      </div>
      {/* Canvas Content */}
      <div className="px-6 py-8">
        <div className="max-w-4xl mx-auto min-h-screen">
          <DndContext
            sensors={sensors}
            collisionDetection={rectIntersection}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
          >
            {topLevelBlocks.length === 0 ? (
              // Empty state with drop zone
              <div
                ref={setEmptyDropRef}
                className={`flex flex-col items-center justify-center h-96 border-2 border-dashed rounded-lg transition-colors ${
                  isOverEmpty ? "border-blue-400 bg-blue-50" : "border-gray-300"
                }`}
              >
                <div className="text-center">
                  <div className="text-4xl mb-4">📝</div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2"> Start building your page </h3>
                  <p className="text-gray-500 mb-6 max-w-sm">
                    Drag blocks from the sidebar or click the quick add buttons to get started.
                  </p>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleAddAndPersist("text")}
                      className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
                    >
                      Add Text Block
                    </button>
                    <button
                      onClick={() => handleAddAndPersist("container")}
                      className="px-4 py-2 border border-gray-300 text-sm rounded-md hover:bg-gray-50"
                    >
                      Add Container
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              // Content area with blocks
              <SortableContext items={topLevelBlocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-4">
                  {/* Drop zone at the top */}
                  <DropZone index={0} />
                  {topLevelBlocks.map((block, index) => (
                    <React.Fragment key={block.id}>
                      <div
                        className={`relative ${selectedBlockId === block.id ? "ring-2 ring-blue-500 ring-opacity-50" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          dispatch(selectBlock(block.id));
                        }}
                      >
                        <SortableBlock block={block} />
                        {/* Block controls overlay */}
                        {selectedBlockId === block.id && (
                          <div className="absolute -top-10 left-0 flex items-center space-x-2 bg-white border rounded-md shadow-sm px-2 py-1">
                            <span className="text-xs font-medium text-gray-600 capitalize"> {block.type} </span>
                            <div className="flex space-x-1">
                              <button
                                onClick={() => dispatch(duplicateBlock(block.id))}
                                className="p-1 text-gray-400 hover:text-gray-600"
                                title="Duplicate"
                              >
                                📋
                              </button>
                              <button
                                onClick={() => dispatch(removeBlock(block.id))}
                                className="p-1 text-gray-400 hover:text-red-600"
                                title="Delete"
                              >
                                🗑️
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                      {/* Drop zone after each block */}
                      <DropZone index={index + 1} />
                    </React.Fragment>
                  ))}
                </div>
              </SortableContext>
            )}
            {/* Drag overlay */}
            {createPortal(
              <DragOverlay>
                {activeId && getActiveBlock() && (
                  <div className="bg-white rounded-lg shadow-lg border-2 border-blue-300 p-4 opacity-90">
                    <SortableBlock block={getActiveBlock()} isDragOverlay />
                  </div>
                )}
              </DragOverlay>,
              document.body
            )}
          </DndContext>
        </div>
      </div>
    </main>
  );
};

export default Canvas;