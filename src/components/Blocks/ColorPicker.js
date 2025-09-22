// src/components/BlockSettings/ColorPicker.js
import React, { useState, useRef, useEffect } from 'react';

const ColorPicker = ({ value = '#000000', onChange, label }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const presetColors = [
    '#000000', '#374151', '#6b7280', '#9ca3af', '#d1d5db', '#f3f4f6', '#ffffff',
    '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#10b981',
    '#14b8a6', '#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7',
    '#d946ef', '#ec4899', '#f43f5e'
  ];

  const handleColorChange = (color) => {
    setInputValue(color);
    onChange(color);
  };

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    
    // Validate hex color
    if (/^#[0-9A-F]{6}$/i.test(newValue)) {
      onChange(newValue);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      
      <div className="flex space-x-2">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2 p-2 border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          style={{ backgroundColor: value }}
        >
          <div 
            className="w-6 h-6 rounded border border-gray-300"
            style={{ backgroundColor: value }}
          />
        </button>
        
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
          placeholder="#000000"
          maxLength={7}
        />
      </div>

      {isOpen && (
        <div className="absolute z-50 mt-2 p-3 bg-white border border-gray-200 rounded-lg shadow-lg">
          <div className="mb-3">
            <input
              type="color"
              value={value}
              onChange={(e) => handleColorChange(e.target.value)}
              className="w-full h-10 border border-gray-300 rounded cursor-pointer"
            />
          </div>
          
          <div className="grid grid-cols-7 gap-1">
            {presetColors.map((color) => (
              <button
                key={color}
                onClick={() => handleColorChange(color)}
                className={`w-8 h-8 rounded border-2 hover:scale-110 transition-transform ${
                  value === color ? 'border-blue-500' : 'border-gray-300'
                }`}
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>

          <div className="mt-3 pt-3 border-t">
            <div className="text-xs text-gray-500 mb-2">Recent Colors</div>
            <div className="flex space-x-1">
              {/* This could be enhanced with localStorage to remember recent colors */}
              <div className="w-6 h-6 bg-gray-100 border border-gray-300 rounded"></div>
              <div className="w-6 h-6 bg-gray-100 border border-gray-300 rounded"></div>
              <div className="w-6 h-6 bg-gray-100 border border-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ColorPicker;