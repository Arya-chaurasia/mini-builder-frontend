
import { useDispatch, useSelector } from "react-redux";
import { addBlock, undo, redo, selectCanUndo, selectCanRedo } from "../redux/slices/pageSlice";
import { useDraggable } from '@dnd-kit/core';
import { store } from "../redux/store";

const DraggableBlockItem = ({ type, icon, label, description }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `sidebar-${type}`,
    data: { type, source: 'sidebar' }
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`group flex items-center p-3 mb-2 rounded-lg border-2 border-dashed border-gray-300 
        hover:border-blue-400 hover:bg-blue-50 cursor-move transition-colors duration-200
        ${isDragging ? 'opacity-50' : 'opacity-100'}`}
    >
      <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-gray-100 rounded-md group-hover:bg-blue-100">
        <span className="text-gray-600 group-hover:text-blue-600">{icon}</span>
      </div>
      <div className="ml-3 flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 group-hover:text-blue-900">{label}</p>
        <p className="text-xs text-gray-500 group-hover:text-blue-600">{description}</p>
      </div>
    </div>
  );
};

const blockTypes = [
  { type: 'text', icon: '📝', label: 'Text', description: 'Add text content with formatting' },
  { type: 'image', icon: '🖼️', label: 'Image', description: 'Add images with captions' },
  { type: 'button', icon: '🔘', label: 'Button', description: 'Call-to-action buttons' },
  { type: 'container', icon: '📦', label: 'Container', description: 'Group other blocks together' },
  { type: 'form', icon: '📋', label: 'Form', description: 'Contact forms and inputs' },
  { type: 'divider', icon: '➖', label: 'Divider', description: 'Separate content sections' },
  { type: 'card', icon: '🃏', label: 'Card', description: 'Content cards with image and text' },
  { type: 'list', icon: '📋', label: 'List', description: 'Bulleted or numbered lists' },
];

const Sidebar = ({ socket }) => {
  const dispatch = useDispatch();
  const canUndo = useSelector(selectCanUndo);
  const canRedo = useSelector(selectCanRedo);

  const quickAdd = (type) => {
    dispatch(addBlock(type));
    if (socket) {
      const currentBlocks = store.getState().page.blocks; // get updated blocks
      socket.emitPageUpdate(currentBlocks);
    }
  };

  return (
    <aside className="w-72 border-r bg-white shadow-sm flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Builder</h2>
          <div className="flex space-x-1">
            <button
              onClick={() => dispatch(undo())}
              disabled={!canUndo}
              className="p-2 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              title="Undo (Ctrl+Z)"
            >
              ↶
            </button>
            <button
              onClick={() => dispatch(redo())}
              disabled={!canRedo}
              className="p-2 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              title="Redo (Ctrl+Y)"
            >
              ↷
            </button>
          </div>
        </div>
      </div>

      {/* Blocks Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Basic Elements</h3>
          <div className="space-y-1">
            {blockTypes.slice(0, 4).map((block) => (
              <DraggableBlockItem
                key={block.type}
                type={block.type}
                icon={block.icon}
                label={block.label}
                description={block.description}
              />
            ))}
          </div>
        </div>

        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Advanced Elements</h3>
          <div className="space-y-1">
            {blockTypes.slice(4).map((block) => (
              <DraggableBlockItem
                key={block.type}
                type={block.type}
                icon={block.icon}
                label={block.label}
                description={block.description}
              />
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-6 pt-4 border-t">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => quickAdd('text')}
              className="p-2 text-xs bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 transition-colors"
            >
              + Text
            </button>
            <button
              onClick={() => quickAdd('button')}
              className="p-2 text-xs bg-green-50 text-green-700 rounded-md hover:bg-green-100 transition-colors"
            >
              + Button
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t bg-gray-50">
        <div className="text-xs text-gray-500">
          <div className="mb-1">💡 Tip: Drag blocks to the canvas</div>
          <div>📱 All blocks are responsive</div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;