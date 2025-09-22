import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  updateBlockContent,
  updateBlockStyles,
  removeBlock,
  duplicateBlock,
  selectSelectedBlock
} from "../../redux/slices/pageSlice";
import ColorPicker from "./ColorPicker";
import StyleControls from "./StyleControls";
import ContentEditor from "./ContentEditor";

const BlockSettings = () => {
  const dispatch = useDispatch();
  const selectedBlock = useSelector(selectSelectedBlock);
  const [activeTab, setActiveTab] = useState('content');
  const [localStyles, setLocalStyles] = useState({});

  useEffect(() => {
    if (selectedBlock) {
      setLocalStyles(selectedBlock.styles || {});
    }
  }, [selectedBlock]);

  if (!selectedBlock) {
    return (
      <aside className="w-80 border-l bg-white flex flex-col">
        <div className="p-6 flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-4">⚙️</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No block selected
            </h3>
            <p className="text-gray-500 text-sm">
              Click on a block in the canvas to edit its properties.
            </p>
          </div>
        </div>
      </aside>
    );
  }

  const handleContentUpdate = (newContent) => {
    dispatch(updateBlockContent({ id: selectedBlock.id, content: newContent }));
  };

  const handleStyleUpdate = (newStyles) => {
    const updatedStyles = { ...localStyles, ...newStyles };
    setLocalStyles(updatedStyles);
    dispatch(updateBlockStyles({ id: selectedBlock.id, styles: updatedStyles }));

  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this block?')) {
      dispatch(removeBlock(selectedBlock.id));
    }
  };

  const handleDuplicate = () => {
    dispatch(duplicateBlock(selectedBlock.id));
  };

  const tabs = [
    { id: 'content', label: 'Content', icon: '📝' },
    { id: 'style', label: 'Style', icon: '🎨' },
    { id: 'layout', label: 'Layout', icon: '📐' },
  ];

  return (
    <aside className="w-80 border-l bg-white flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-lg">
              {selectedBlock.type === 'text'}
              {selectedBlock.type === 'image'}
              {selectedBlock.type === 'button'}
              {selectedBlock.type === 'container'}
              {selectedBlock.type === 'form'}
              {selectedBlock.type === 'divider'}
              {selectedBlock.type === 'card'}
              {selectedBlock.type === 'list'}
            </span>
            <div>
              <h3 className="font-medium text-gray-900 capitalize">
                {selectedBlock.type} Block
              </h3>
              <p className="text-xs text-gray-500">
                ID: {selectedBlock.id.slice(0, 8)}...
              </p>
            </div>
          </div>

          <div className="flex space-x-1">
            <button
              onClick={handleDuplicate}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
              title="Duplicate block"
            >
              📋
            </button>
            <button
              onClick={handleDelete}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
              title="Delete block"
            >
              🗑️
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 px-3 rounded-md text-xs font-medium transition-colors flex items-center justify-center space-x-1 ${activeTab === tab.id
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
                }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'content' && (
          <ContentEditor
            block={selectedBlock}
            onUpdate={handleContentUpdate}
          />
        )}

        {activeTab === 'style' && (
          <StyleControls
            block={selectedBlock}
            styles={localStyles}
            onUpdate={handleStyleUpdate}
          />
        )}

        {activeTab === 'layout' && (
          <div className="p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Spacing
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-gray-500">Margin</label>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={parseInt(localStyles.margin) || 0}
                    onChange={(e) => handleStyleUpdate({ margin: `${e.target.value}px` })}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500">Padding</label>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={parseInt(localStyles.padding) || 0}
                    onChange={(e) => handleStyleUpdate({ padding: `${e.target.value}px` })}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Alignment
              </label>
              <div className="grid grid-cols-3 gap-1">
                {['left', 'center', 'right'].map((align) => (
                  <button
                    key={align}
                    onClick={() => handleStyleUpdate({ textAlign: align })}
                    className={`py-2 px-3 text-xs border rounded ${localStyles.textAlign === align
                        ? 'bg-pink-50 border-pink-300 text-pink-700'
                        : 'border-gray-300 hover:bg-gray-50'
                      }`}
                  >
                    {align}
                  </button>
                ))}
              </div>
            </div>

            {selectedBlock.type === 'container' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Background
                </label>
                <ColorPicker
                  value={localStyles.backgroundColor || '#ffffff'}
                  onChange={(color) => handleStyleUpdate({ backgroundColor: color })}
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Border Radius
              </label>
              <input
                type="range"
                min="0"
                max="25"
                value={parseInt(localStyles.borderRadius) || 0}
                onChange={(e) => handleStyleUpdate({ borderRadius: `${e.target.value}px` })}
                className="w-full"
              />
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t bg-gray-50">
        <div className="flex space-x-2">
          <button
            onClick={handleDuplicate}
            className="flex-1 py-2 px-3 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Duplicate
          </button>
          <button
            onClick={handleDelete}
            className="flex-1 py-2 px-3 text-sm bg-red-600 text-white rounded-md hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </aside>
  );
};

export default BlockSettings;