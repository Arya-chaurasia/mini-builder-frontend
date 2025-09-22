// src/components/Blocks/FormBlock.js
import React from "react";

const FormBlock = ({ block }) => {
  const { fields = [], submitText = "Submit", action = "" } = block.content;
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // In editor mode, prevent actual form submission
    console.log('Form submitted (preview mode)');
  };

  const renderField = (field) => {
    const baseInputStyles = "w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500";
    
    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            key={field.id}
            placeholder={field.placeholder || field.label}
            required={field.required}
            className={`${baseInputStyles} resize-none`}
            rows={4}
            disabled
          />
        );
      case 'select':
        return (
          <select
            key={field.id}
            required={field.required}
            className={baseInputStyles}
            disabled
          >
            <option value="">Select {field.label}</option>
            {field.options?.map((option, idx) => (
              <option key={idx} value={option}>{option}</option>
            ))}
          </select>
        );
      case 'checkbox':
        return (
          <div key={field.id} className="flex items-center">
            <input
              type="checkbox"
              id={field.id}
              required={field.required}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              disabled
            />
            <label htmlFor={field.id} className="ml-2 text-sm text-gray-700">
              {field.label}
            </label>
          </div>
        );
      case 'radio':
        return (
          <div key={field.id} className="space-y-2">
            <div className="text-sm font-medium text-gray-700">{field.label}</div>
            {field.options?.map((option, idx) => (
              <div key={idx} className="flex items-center">
                <input
                  type="radio"
                  name={field.id}
                  value={option}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  disabled
                />
                <label className="ml-2 text-sm text-gray-700">{option}</label>
              </div>
            ))}
          </div>
        );
      default:
        return (
          <input
            key={field.id}
            type={field.type}
            placeholder={field.placeholder || field.label}
            required={field.required}
            className={baseInputStyles}
            disabled
          />
        );
    }
  };

  return (
    <div style={block.styles} className="max-w-md">
      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map((field) => (
          <div key={field.id}>
            {field.type !== 'checkbox' && field.type !== 'radio' && (
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
            )}
            {renderField(field)}
          </div>
        ))}
        
        <button
          type="submit"
          className="w-full py-3 px-4 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          style={{
            backgroundColor: block.styles?.submitButtonColor || '#3b82f6'
          }}
        >
          {submitText}
        </button>
        
        <div className="text-xs text-gray-500 text-center">
          Form is disabled in editor mode
        </div>
      </form>
    </div>
  );
};

export default FormBlock;