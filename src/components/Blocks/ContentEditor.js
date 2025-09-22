// src/components/BlockSettings/ContentEditor.js
import React, { useState } from 'react';
//import { uploadImage } from '../../api';

const ContentEditor = ({ block, onUpdate }) => {
  const [uploading, setUploading] = useState(false);

//   const handleImageUpload = async (event) => {
//     const file = event.target.files[0];
//     if (!file) return;

//     setUploading(true);
//     try {
//       const response = await uploadImage(file);
//       onUpdate({ ...block.content, src: response.data.url });
//     } catch (error) {
//       console.error('Failed to upload image:', error);
//       alert('Failed to upload image. Please try again.');
//     } finally {
//       setUploading(false);
//     }
//   };

  const renderEditor = () => {
    switch (block.type) {
      case 'text':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text Content
              </label>
              <textarea
                value={block.content.text || ''}
                onChange={(e) => onUpdate({ ...block.content, text: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 resize-none"
                rows={4}
                placeholder="Enter your text here..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text Type
              </label>
              <select
                value={block.content.tag || 'p'}
                onChange={(e) => onUpdate({ ...block.content, tag: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="h1">Heading 1</option>
                <option value="h2">Heading 2</option>
                <option value="h3">Heading 3</option>
                <option value="h4">Heading 4</option>
                <option value="p">Paragraph</option>
                <option value="blockquote">Quote</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text Formatting
              </label>
              <div className="flex space-x-2">
                <button
                  onClick={() => onUpdate({ 
                    ...block.content, 
                    formatting: { 
                      ...block.content.formatting, 
                      bold: !block.content.formatting?.bold 
                    } 
                  })}
                  className={`px-3 py-1 text-sm border rounded ${
                    block.content.formatting?.bold 
                      ? 'bg-gray-900 text-white border-gray-900' 
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <strong>B</strong>
                </button>
                <button
                  onClick={() => onUpdate({ 
                    ...block.content, 
                    formatting: { 
                      ...block.content.formatting, 
                      italic: !block.content.formatting?.italic 
                    } 
                  })}
                  className={`px-3 py-1 text-sm border rounded ${
                    block.content.formatting?.italic 
                      ? 'bg-gray-900 text-white border-gray-900' 
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <em>I</em>
                </button>
                <button
                  onClick={() => onUpdate({ 
                    ...block.content, 
                    formatting: { 
                      ...block.content.formatting, 
                      underline: !block.content.formatting?.underline 
                    } 
                  })}
                  className={`px-3 py-1 text-sm border rounded ${
                    block.content.formatting?.underline 
                      ? 'bg-gray-900 text-white border-gray-900' 
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <u>U</u>
                </button>
              </div>
            </div>
          </div>
        );

      case 'image':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image Source
              </label>
              <div className="space-y-2">
                <input
                  type="text"
                  value={block.content.src || ''}
                  onChange={(e) => onUpdate({ ...block.content, src: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  placeholder="https://example.com/image.jpg or upload below"
                />
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    //onChange={handleImageUpload}
                    disabled={uploading}
                    className="w-full p-2 border border-dashed border-gray-300 rounded-md file:mr-4 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                  {uploading && (
                    <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center">
                      <div className="text-sm text-blue-600">Uploading...</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Alt Text
              </label>
              <input
                type="text"
                value={block.content.alt || ''}
                onChange={(e) => onUpdate({ ...block.content, alt: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="Describe the image for accessibility"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image Size
              </label>
              <select
                value={block.content.size || 'medium'}
                onChange={(e) => onUpdate({ ...block.content, size: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="small">Small (300px)</option>
                <option value="medium">Medium (600px)</option>
                <option value="large">Large (900px)</option>
                <option value="full">Full Width</option>
              </select>
            </div>

            {block.content.src && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preview
                </label>
                <img
                  src={block.content.src}
                  alt={block.content.alt || 'Preview'}
                  className="w-full max-w-xs rounded-md border"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEyMCIgZmlsbD0iI2Y3ZjdmNyIgc3Ryb2tlPSIjZGRkIiBzdHJva2Utd2lkdGg9IjEiLz4KICA8dGV4dCB4PSIxMDAiIHk9IjY1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkltYWdlIG5vdCBmb3VuZDwvdGV4dD4KPC9zdmc+';
                  }}
                />
              </div>
            )}
          </div>
        );

      case 'button':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Button Text
              </label>
              <input
                type="text"
                value={block.content.label || ''}
                onChange={(e) => onUpdate({ ...block.content, label: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="Click me"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Link URL
              </label>
              <input
                type="url"
                value={block.content.url || ''}
                onChange={(e) => onUpdate({ ...block.content, url: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="https://example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Button Variant
              </label>
              <select
                value={block.content.variant || 'primary'}
                onChange={(e) => onUpdate({ ...block.content, variant: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="primary">Primary</option>
                <option value="secondary">Secondary</option>
                <option value="outline">Outline</option>
                <option value="ghost">Ghost</option>
              </select>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="openNewTab"
                checked={block.content.openNewTab || false}
                onChange={(e) => onUpdate({ ...block.content, openNewTab: e.target.checked })}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="openNewTab" className="ml-2 text-sm text-gray-700">
                Open in new tab
              </label>
            </div>
          </div>
        );

      case 'container':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Layout Direction
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onUpdate({ ...block.content, layout: 'vertical' })}
                  className={`p-3 border rounded-md text-sm ${
                    block.content.layout === 'vertical'
                      ? 'bg-blue-50 border-blue-300 text-blue-700'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  📄 Vertical
                </button>
                <button
                  onClick={() => onUpdate({ ...block.content, layout: 'horizontal' })}
                  className={`p-3 border rounded-md text-sm ${
                    block.content.layout === 'horizontal'
                      ? 'bg-blue-50 border-blue-300 text-blue-700'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  📋 Horizontal
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Background Type
              </label>
              <select
                value={block.content.background?.type || 'color'}
                onChange={(e) => onUpdate({ 
                  ...block.content, 
                  background: { ...block.content.background, type: e.target.value }
                })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="color">Solid Color</option>
                <option value="gradient">Gradient</option>
                <option value="image">Background Image</option>
              </select>
            </div>
          </div>
        );

      case 'form':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Form Action URL
              </label>
              <input
                type="url"
                value={block.content.action || ''}
                onChange={(e) => onUpdate({ ...block.content, action: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="https://example.com/submit"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Submit Button Text
              </label>
              <input
                type="text"
                value={block.content.submitText || 'Submit'}
                onChange={(e) => onUpdate({ ...block.content, submitText: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Form Fields
              </label>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {block.content.fields?.map((field, index) => (
                  <div key={field.id} className="flex items-center space-x-2 p-2 bg-gray-50 rounded">
                    <select
                      value={field.type}
                      onChange={(e) => {
                        const newFields = [...block.content.fields];
                        newFields[index].type = e.target.value;
                        onUpdate({ ...block.content, fields: newFields });
                      }}
                      className="text-xs border border-gray-300 rounded px-1 py-1"
                    >
                      <option value="text">Text</option>
                      <option value="email">Email</option>
                      <option value="tel">Phone</option>
                      <option value="textarea">Textarea</option>
                    </select>
                    <input
                      type="text"
                      value={field.label}
                      onChange={(e) => {
                        const newFields = [...block.content.fields];
                        newFields[index].label = e.target.value;
                        onUpdate({ ...block.content, fields: newFields });
                      }}
                      className="flex-1 text-xs p-1 border border-gray-300 rounded"
                      placeholder="Field label"
                    />
                    <button
                      onClick={() => {
                        const newFields = block.content.fields.filter((_, i) => i !== index);
                        onUpdate({ ...block.content, fields: newFields });
                      }}
                      className="text-red-500 hover:text-red-700 text-xs"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => {
                  const newField = {
                    id: Date.now().toString(),
                    type: 'text',
                    label: 'New Field',
                    placeholder: '',
                    required: false
                  };
                  onUpdate({ 
                    ...block.content, 
                    fields: [...(block.content.fields || []), newField]
                  });
                }}
                className="w-full p-2 border border-dashed border-gray-300 rounded-md text-sm text-gray-600 hover:bg-gray-50"
              >
                + Add Field
              </button>
            </div>
          </div>
        );

      case 'list':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                List Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onUpdate({ ...block.content, ordered: false })}
                  className={`p-2 border rounded-md text-sm ${
                    !block.content.ordered
                      ? 'bg-blue-50 border-blue-300 text-blue-700'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  • Bulleted
                </button>
                <button
                  onClick={() => onUpdate({ ...block.content, ordered: true })}
                  className={`p-2 border rounded-md text-sm ${
                    block.content.ordered
                      ? 'bg-blue-50 border-blue-300 text-blue-700'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  1. Numbered
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                List Items
              </label>
              <div className="space-y-2">
                {block.content.items?.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => {
                        const newItems = [...block.content.items];
                        newItems[index] = e.target.value;
                        onUpdate({ ...block.content, items: newItems });
                      }}
                      className="flex-1 p-2 text-sm border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                    <button
                      onClick={() => {
                        const newItems = block.content.items.filter((_, i) => i !== index);
                        onUpdate({ ...block.content, items: newItems });
                      }}
                      className="text-red-500 hover:text-red-700"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => {
                  const newItems = [...(block.content.items || []), 'New item'];
                  onUpdate({ ...block.content, items: newItems });
                }}
                className="w-full p-2 border border-dashed border-gray-300 rounded-md text-sm text-gray-600 hover:bg-gray-50 mt-2"
              >
                + Add Item
              </button>
            </div>
          </div>
        );

      case 'card':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Title
              </label>
              <input
                type="text"
                value={block.content.title || ''}
                onChange={(e) => onUpdate({ ...block.content, title: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="Card Title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={block.content.description || ''}
                onChange={(e) => onUpdate({ ...block.content, description: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 resize-none"
                rows={3}
                placeholder="Card description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image URL
              </label>
              <input
                type="url"
                value={block.content.imageUrl || ''}
                onChange={(e) => onUpdate({ ...block.content, imageUrl: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Button Text
              </label>
              <input
                type="text"
                value={block.content.buttonText || ''}
                onChange={(e) => onUpdate({ ...block.content, buttonText: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="Learn More"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Button URL
              </label>
              <input
                type="url"
                value={block.content.buttonUrl || ''}
                onChange={(e) => onUpdate({ ...block.content, buttonUrl: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="https://example.com"
              />
            </div>
          </div>
        );

      case 'divider':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Orientation
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onUpdate({ ...block.content, orientation: 'horizontal' })}
                  className={`p-2 border rounded-md text-sm ${
                    block.content.orientation !== 'vertical'
                      ? 'bg-blue-50 border-blue-300 text-blue-700'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  ➖ Horizontal
                </button>
                <button
                  onClick={() => onUpdate({ ...block.content, orientation: 'vertical' })}
                  className={`p-2 border rounded-md text-sm ${
                    block.content.orientation === 'vertical'
                      ? 'bg-blue-50 border-blue-300 text-blue-700'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  | Vertical
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Line Style
              </label>
              <select
                value={block.content.style || 'solid'}
                onChange={(e) => onUpdate({ ...block.content, style: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="solid">Solid</option>
                <option value="dashed">Dashed</option>
                <option value="dotted">Dotted</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Thickness ({block.content.thickness || 1}px)
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={block.content.thickness || 1}
                onChange={(e) => onUpdate({ ...block.content, thickness: parseInt(e.target.value) })}
                className="w-full"
              />
            </div>
          </div>
        );

      default:
        return (
          <div className="p-4 text-center text-gray-500">
            <div className="text-4xl mb-2">🔧</div>
            <p>Content editor not available for {block.type} blocks</p>
          </div>
        );
    }
  };

  return (
    <div className="p-4">
      {renderEditor()}
    </div>
  );
};

export default ContentEditor;