// src/components/BlockSettings/StyleControls.js
import React from 'react';
import ColorPicker from './ColorPicker';

const StyleControls = ({ block, styles, onUpdate }) => {
  const renderStyleControls = () => {
    const commonControls = (
      <>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Width
          </label>
          <select
            value={styles.width || 'auto'}
            onChange={(e) => onUpdate({ width: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="auto">Auto</option>
            <option value="25%">25%</option>
            <option value="50%">50%</option>
            <option value="75%">75%</option>
            <option value="100%">100%</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Opacity ({Math.round((styles.opacity || 1) * 100)}%)
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={styles.opacity || 1}
            onChange={(e) => onUpdate({ opacity: parseFloat(e.target.value) })}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Box Shadow
          </label>
          <select
            value={styles.boxShadow || 'none'}
            onChange={(e) => onUpdate({ boxShadow: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="none">None</option>
            <option value="0 1px 3px rgba(0,0,0,0.1)">Small</option>
            <option value="0 4px 6px rgba(0,0,0,0.1)">Medium</option>
            <option value="0 10px 25px rgba(0,0,0,0.15)">Large</option>
          </select>
        </div>
      </>
    );

    switch (block.type) {
      case 'text':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Font Size ({styles.fontSize || '16px'})
              </label>
              <input
                type="range"
                min="12"
                max="72"
                value={parseInt(styles.fontSize) || 16}
                onChange={(e) => onUpdate({ fontSize: `${e.target.value}px` })}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Font Weight
              </label>
              <select
                value={styles.fontWeight || 'normal'}
                onChange={(e) => onUpdate({ fontWeight: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="normal">Normal</option>
                <option value="bold">Bold</option>
                <option value="lighter">Light</option>
                <option value="300">Light (300)</option>
                <option value="400">Regular (400)</option>
                <option value="500">Medium (500)</option>
                <option value="600">Semi Bold (600)</option>
                <option value="700">Bold (700)</option>
                <option value="800">Extra Bold (800)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text Color
              </label>
              <ColorPicker
                value={styles.color || '#000000'}
                onChange={(color) => onUpdate({ color })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Line Height ({styles.lineHeight || '1.5'})
              </label>
              <input
                type="range"
                min="1"
                max="3"
                step="0.1"
                value={parseFloat(styles.lineHeight) || 1.5}
                onChange={(e) => onUpdate({ lineHeight: e.target.value })}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Letter Spacing ({styles.letterSpacing || '0px'})
              </label>
              <input
                type="range"
                min="-2"
                max="5"
                step="0.1"
                value={parseFloat(styles.letterSpacing) || 0}
                onChange={(e) => onUpdate({ letterSpacing: `${e.target.value}px` })}
                className="w-full"
              />
            </div>

            {commonControls}
          </div>
        );

      case 'button':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Button Size
              </label>
              <div className="grid grid-cols-3 gap-1">
                {['small', 'medium', 'large'].map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      const sizeMap = {
                        small: { padding: '8px 16px', fontSize: '14px' },
                        medium: { padding: '12px 24px', fontSize: '16px' },
                        large: { padding: '16px 32px', fontSize: '18px' }
                      };
                      onUpdate(sizeMap[size]);
                    }}
                    className="py-2 px-3 text-xs border rounded capitalize hover:bg-gray-50"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Background Color
              </label>
              <ColorPicker
                value={styles.backgroundColor || '#3b82f6'}
                onChange={(color) => onUpdate({ backgroundColor: color })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text Color
              </label>
              <ColorPicker
                value={styles.color || '#ffffff'}
                onChange={(color) => onUpdate({ color })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Border Width ({styles.borderWidth || '0px'})
              </label>
              <input
                type="range"
                min="0"
                max="5"
                value={parseInt(styles.borderWidth) || 0}
                onChange={(e) => onUpdate({ 
                  borderWidth: `${e.target.value}px`,
                  borderStyle: e.target.value > 0 ? 'solid' : 'none'
                })}
                className="w-full"
              />
            </div>

            {parseInt(styles.borderWidth) > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Border Color
                </label>
                <ColorPicker
                  value={styles.borderColor || '#3b82f6'}
                  onChange={(color) => onUpdate({ borderColor: color })}
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hover Effect
              </label>
              <select
                value={styles.hoverEffect || 'darken'}
                onChange={(e) => onUpdate({ hoverEffect: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="none">None</option>
                <option value="darken">Darken</option>
                <option value="lighten">Lighten</option>
                <option value="scale">Scale Up</option>
                <option value="shadow">Add Shadow</option>
              </select>
            </div>

            {commonControls}
          </div>
        );

      case 'image':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image Fit
              </label>
              <select
                value={styles.objectFit || 'cover'}
                onChange={(e) => onUpdate({ objectFit: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="cover">Cover</option>
                <option value="contain">Contain</option>
                <option value="fill">Fill</option>
                <option value="none">None</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter
              </label>
              <select
                value={styles.filter || 'none'}
                onChange={(e) => onUpdate({ filter: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="none">None</option>
                <option value="grayscale(100%)">Grayscale</option>
                <option value="sepia(100%)">Sepia</option>
                <option value="blur(2px)">Blur</option>
                <option value="brightness(150%)">Bright</option>
                <option value="contrast(150%)">High Contrast</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Border Style
              </label>
              <select
                value={styles.borderStyle || 'none'}
                onChange={(e) => onUpdate({ 
                  borderStyle: e.target.value,
                  borderWidth: e.target.value !== 'none' ? '2px' : '0px'
                })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="none">None</option>
                <option value="solid">Solid</option>
                <option value="dashed">Dashed</option>
                <option value="dotted">Dotted</option>
              </select>
            </div>

            {styles.borderStyle && styles.borderStyle !== 'none' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Border Color
                </label>
                <ColorPicker
                  value={styles.borderColor || '#e5e7eb'}
                  onChange={(color) => onUpdate({ borderColor: color })}
                />
              </div>
            )}

            {commonControls}
          </div>
        );

      case 'container':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Background Color
              </label>
              <ColorPicker
                value={styles.backgroundColor || '#ffffff'}
                onChange={(color) => onUpdate({ backgroundColor: color })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Border
              </label>
              <div className="grid grid-cols-2 gap-2 mb-2">
                <div>
                  <label className="text-xs text-gray-500">Width</label>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    value={parseInt(styles.borderWidth) || 0}
                    onChange={(e) => onUpdate({ 
                      borderWidth: `${e.target.value}px`,
                      borderStyle: e.target.value > 0 ? 'solid' : 'none'
                    })}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500">Style</label>
                  <select
                    value={styles.borderStyle || 'solid'}
                    onChange={(e) => onUpdate({ borderStyle: e.target.value })}
                    className="w-full p-1 text-xs border border-gray-300 rounded"
                  >
                    <option value="solid">Solid</option>
                    <option value="dashed">Dashed</option>
                    <option value="dotted">Dotted</option>
                  </select>
                </div>
              </div>
              {parseInt(styles.borderWidth) > 0 && (
                <ColorPicker
                  value={styles.borderColor || '#e5e7eb'}
                  onChange={(color) => onUpdate({ borderColor: color })}
                />
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gap Between Items ({styles.gap || '16px'})
              </label>
              <input
                type="range"
                min="0"
                max="50"
                value={parseInt(styles.gap) || 16}
                onChange={(e) => onUpdate({ gap: `${e.target.value}px` })}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Justify Content
              </label>
              <select
                value={styles.justifyContent || 'flex-start'}
                onChange={(e) => onUpdate({ justifyContent: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="flex-start">Start</option>
                <option value="center">Center</option>
                <option value="flex-end">End</option>
                <option value="space-between">Space Between</option>
                <option value="space-around">Space Around</option>
              </select>
            </div>

            {commonControls}
          </div>
        );

      case 'card':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Background
              </label>
              <ColorPicker
                value={styles.backgroundColor || '#ffffff'}
                onChange={(color) => onUpdate({ backgroundColor: color })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title Color
              </label>
              <ColorPicker
                value={styles.titleColor || '#1f2937'}
                onChange={(color) => onUpdate({ titleColor: color })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text Color
              </label>
              <ColorPicker
                value={styles.textColor || '#6b7280'}
                onChange={(color) => onUpdate({ textColor: color })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Style
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onUpdate({ 
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                    border: 'none'
                  })}
                  className="py-2 px-3 text-xs border rounded hover:bg-gray-50"
                >
                  Shadow
                </button>
                <button
                  onClick={() => onUpdate({ 
                    boxShadow: 'none',
                    border: '1px solid #e5e7eb'
                  })}
                  className="py-2 px-3 text-xs border rounded hover:bg-gray-50"
                >
                  Border
                </button>
              </div>
            </div>

            {commonControls}
          </div>
        );

      case 'divider':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Line Color
              </label>
              <ColorPicker
                value={styles.borderColor || '#d1d5db'}
                onChange={(color) => onUpdate({ borderColor: color })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Line Width (%)
              </label>
              <input
                type="range"
                min="10"
                max="100"
                value={parseInt(styles.width) || 100}
                onChange={(e) => onUpdate({ width: `${e.target.value}%` })}
                className="w-full"
              />
            </div>

            {commonControls}
          </div>
        );

      case 'list':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text Color
              </label>
              <ColorPicker
                value={styles.color || '#374151'}
                onChange={(color) => onUpdate({ color })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Font Size ({styles.fontSize || '16px'})
              </label>
              <input
                type="range"
                min="12"
                max="24"
                value={parseInt(styles.fontSize) || 16}
                onChange={(e) => onUpdate({ fontSize: `${e.target.value}px` })}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Item Spacing ({styles.marginBottom || '8px'})
              </label>
              <input
                type="range"
                min="4"
                max="20"
                value={parseInt(styles.marginBottom) || 8}
                onChange={(e) => onUpdate({ marginBottom: `${e.target.value}px` })}
                className="w-full"
              />
            </div>

            {commonControls}
          </div>
        );

      case 'form':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Form Background
              </label>
              <ColorPicker
                value={styles.backgroundColor || '#ffffff'}
                onChange={(color) => onUpdate({ backgroundColor: color })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Input Style
              </label>
              <select
                value={styles.inputStyle || 'outlined'}
                onChange={(e) => onUpdate({ inputStyle: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="outlined">Outlined</option>
                <option value="filled">Filled</option>
                <option value="underlined">Underlined</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Submit Button Color
              </label>
              <ColorPicker
                value={styles.submitButtonColor || '#3b82f6'}
                onChange={(color) => onUpdate({ submitButtonColor: color })}
              />
            </div>

            {commonControls}
          </div>
        );

      default:
        return (
          <div className="space-y-4">
            {commonControls}
          </div>
        );
    }
  };

  return (
    <div className="p-4">
      {renderStyleControls()}
    </div>
  );
};

export default StyleControls;