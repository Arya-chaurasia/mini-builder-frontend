// src/redux/slices/pageSlice.js
import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  id: null,
  title: "Untitled Page",
  blocks: [],
  selectedBlockId: null,
  status: "idle", // idle, loading, success, error
  history: {
    past: [],
    present: null,
    future: [],
  },
};

// Helper: default content per block type
export const getDefaultContent = (type) => {
  switch (type) {
    case "text":
      return { text: "Edit me...", tag: "p" };
    case "image":
      return { src: "", alt: "" };
    case "button":
      return { label: "Click me", url: "#" };
    case "container":
      return { layout: "vertical" };
    case "form":
      return { fields: [], submitText: "Submit", action: "" };
    case "divider":
      return { orientation: "horizontal" };
    case "card":
      return { title: "Card Title", description: "Card description", imageUrl: "" };
    case "list":
      return { items: ["Item 1", "Item 2"], ordered: false };
    default:
      return {};
  }
};

// Helper: default styles per block type
export const getDefaultStyles = (type) => {
  switch (type) {
    case "text":
      return { fontSize: "16px", color: "#000", textAlign: "left" };
    case "image":
      return { width: "100%", height: "auto" };
    case "button":
      return { backgroundColor: "#3b82f6", color: "#fff", padding: "12px 24px", borderRadius: "6px" };
    case "container":
      return { padding: "16px", backgroundColor: "#f9fafb", borderRadius: "8px" };
    case "card":
      return { padding: "16px", backgroundColor: "#fff", borderRadius: "8px", border: "1px solid #e5e7eb" };
    default:
      return {};
  }
};

// Save current state to history for undo/redo
const saveToHistory = (state) => {
  const current = {
    blocks: state.blocks.map(b => ({ ...b })), // shallow copy
    selectedBlockId: state.selectedBlockId,
  };

  if (state.history.present) state.history.past.push(state.history.present);
  state.history.present = current;
  state.history.future = [];

  // limit history size
  if (state.history.past.length > 50) state.history.past.shift();
};

const pageSlice = createSlice({
  name: "page",
  initialState,
  reducers: {
    // Set complete page state
    setPage(state, action) {
      Object.assign(state, action.payload);
      state.history.present = { blocks: state.blocks, selectedBlockId: state.selectedBlockId };
      state.status = "success";
    },

    // Set loading status
    setStatus(state, action) {
      state.status = action.payload;
    },

    // Loading states for async operations
    loadPageStart(state) {
      state.status = "loading";
    },

    loadPageSuccess(state, action) {
      Object.assign(state, action.payload);
      state.history.present = { blocks: state.blocks, selectedBlockId: state.selectedBlockId };
      state.status = "success";
    },

    loadPageError(state, action) {
      state.status = "error";
      state.error = action.payload;
    },

    // Create new page
    createNewPage(state, action) {
      state.id = action.payload?.id || null;
      state.title = action.payload?.title || "Untitled Page";
      state.blocks = [];
      state.selectedBlockId = null;
      state.status = "idle";
      state.history = { past: [], present: null, future: [] };
    },

    // Update page title
    updateTitle(state, action) {
      state.title = action.payload;
    },

    // Set page ID
    setPageId(state, action) {
      state.id = action.payload;
    },

    // Updated addBlock to handle both simple and complex payloads
    addBlock: {
      reducer(state, action) {
        saveToHistory(state);
        const { block, parentId, insertIndex } = action.payload;
        
        // Set parentId if provided
        if (parentId) {
          block.parentId = parentId;
        }
        
        // Insert at specific index or add to end
        if (insertIndex !== undefined) {
          state.blocks.splice(insertIndex, 0, block);
        } else {
          state.blocks.push(block);
        }
        
        state.selectedBlockId = block.id;
      },
      prepare(typeOrPayload, parentId, insertIndex) {
        // Handle both old and new signatures
        if (typeof typeOrPayload === 'string') {
          // Old signature: addBlock('text')
          const id = nanoid();
          const block = {
            id,
            type: typeOrPayload,
            content: getDefaultContent(typeOrPayload),
            styles: getDefaultStyles(typeOrPayload),
          };
          return { payload: { block, parentId, insertIndex } };
        } else {
          // New signature: addBlock({ block, parentId, insertIndex })
          return { payload: typeOrPayload };
        }
      },
    },

    // Update block content
    updateBlockContent(state, action) {
      saveToHistory(state);
      const { id, content } = action.payload;
      const block = state.blocks.find(b => b.id === id);
      if (block) block.content = { ...block.content, ...content };
    },

    // Update block styles
    updateBlockStyles(state, action) {
      saveToHistory(state);
      const { id, styles } = action.payload;
      const block = state.blocks.find(b => b.id === id);
      if (block) block.styles = { ...block.styles, ...styles };
    },

    // Generic block update (for Redux sync)
    updateBlockInRedux(state, action) {
      const { id, ...updates } = action.payload;
      const blockIndex = state.blocks.findIndex(b => b.id === id);
      if (blockIndex !== -1) {
        state.blocks[blockIndex] = { ...state.blocks[blockIndex], ...updates };
      }
    },

    // Remove block
    removeBlock(state, action) {
      saveToHistory(state);
      const blockId = action.payload;
      state.blocks = state.blocks.filter(b => b.id !== blockId);
      if (state.selectedBlockId === blockId) state.selectedBlockId = null;
    },

    // Remove block from Redux (for sync)
    removeBlockFromRedux(state, action) {
      const blockId = action.payload;
      state.blocks = state.blocks.filter(b => b.id !== blockId);
      if (state.selectedBlockId === blockId) state.selectedBlockId = null;
    },

    // Duplicate block
    duplicateBlock(state, action) {
      saveToHistory(state);
      const block = state.blocks.find(b => b.id === action.payload);
      if (block) {
        const newBlock = { ...block, id: nanoid() };
        const insertIndex = state.blocks.findIndex(b => b.id === action.payload) + 1;
        state.blocks.splice(insertIndex, 0, newBlock);
        state.selectedBlockId = newBlock.id;
      }
    },

    // Reorder blocks
    reorderBlocks(state, action) {
      saveToHistory(state);
      state.blocks = action.payload;
    },

    // Block selection
    selectBlock(state, action) {
      state.selectedBlockId = action.payload;
    },

    // Clear selection
    clearSelection(state) {
      state.selectedBlockId = null;
    },

    // Undo
    undo(state) {
      if (state.history.past.length > 0) {
        const previous = state.history.past.pop();
        state.history.future.unshift(state.history.present);
        state.history.present = previous;
        state.blocks = previous.blocks;
        state.selectedBlockId = previous.selectedBlockId;
      }
    },

    // Redo
    redo(state) {
      if (state.history.future.length > 0) {
        const next = state.history.future.shift();
        state.history.past.push(state.history.present);
        state.history.present = next;
        state.blocks = next.blocks;
        state.selectedBlockId = next.selectedBlockId;
      }
    },
  },
});

// Selectors
export const selectSelectedBlock = (state) =>
  state.page.blocks.find(b => b.id === state.page.selectedBlockId);

export const selectBlocksByParent = (state, parentId) =>
  state.page.blocks.filter(b => b.parentId === parentId);

export const selectCanUndo = (state) => state.page.history.past.length > 0;
export const selectCanRedo = (state) => state.page.history.future.length > 0;

export const {
  setPage,
  setStatus,
  loadPageStart,
  loadPageSuccess,
  loadPageError,
  createNewPage,
  updateTitle,
  setPageId,
  addBlock,
  updateBlockContent,
  updateBlockStyles,
  updateBlockInRedux,
  removeBlock,
  removeBlockFromRedux,
  duplicateBlock,
  reorderBlocks,
  selectBlock,
  clearSelection,
  undo,
  redo,
} = pageSlice.actions;

export default pageSlice.reducer;