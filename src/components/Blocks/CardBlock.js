// src/components/Blocks/CardBlock.js
import React from "react";

const CardBlock = ({ block }) => {
  const { title, description, imageUrl, buttonText, buttonUrl } = block.content;
  
  return (
    <div style={block.styles} className="max-w-sm bg-white rounded-lg overflow-hidden">
      {imageUrl && (
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-48 object-cover"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
      )}
      <div className="p-6">
        <h3 
          className="text-xl font-semibold mb-2"
          style={{ color: block.styles?.titleColor || '#1f2937' }}
        >
          {title}
        </h3>
        <p 
          className="text-gray-600 mb-4 leading-relaxed"
          style={{ color: block.styles?.textColor || '#6b7280' }}
        >
          {description}
        </p>
        {buttonText && (
          <a
            href={buttonUrl || '#'}
            className="inline-block px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors"
          >
            {buttonText}
          </a>
        )}
      </div>
    </div>
  );
};

// src/components/Blocks/ListBlock.js
const ListBlock = ({ block }) => {
  const { items = [], ordered = false, style = 'bullet' } = block.content;
  
  const ListTag = ordered ? 'ol' : 'ul';
  
  const listStyles = {
    ...block.styles,
    listStyle: ordered ? 'decimal' : (style === 'bullet' ? 'disc' : 'none'),
    paddingLeft: style === 'none' ? '0' : '1.5rem',
  };

  return (
    <ListTag style={listStyles} className="space-y-2">
      {items.map((item, index) => (
        <li 
          key={index}
          style={{ 
            marginBottom: block.styles?.marginBottom || '8px',
            color: block.styles?.color || '#374151' 
          }}
          className="leading-relaxed"
        >
          {style === 'custom' && !ordered && (
            <span className="mr-2">•</span>
          )}
          {item}
        </li>
      ))}
    </ListTag>
  );
};

// src/components/Blocks/DividerBlock.js
const DividerBlock = ({ block }) => {
  const { orientation = 'horizontal', thickness = 1, style = 'solid' } = block.content;
  
  if (orientation === 'vertical') {
    return (
      <div 
        className="flex justify-center"
        style={block.styles}
      >
        <div
          style={{
            width: `${thickness}px`,
            height: '100px',
            backgroundColor: block.styles?.borderColor || '#d1d5db',
            borderStyle: style,
          }}
        />
      </div>
    );
  }

  return (
    <div 
      style={{
        ...block.styles,
        width: block.styles?.width || '100%',
        height: `${thickness}px`,
        backgroundColor: block.styles?.borderColor || '#d1d5db',
        margin: block.styles?.margin || '20px 0',
      }}
      className="mx-auto"
    />
  );
};

// Enhanced TextBlock.js
const TextBlock = ({ block }) => {
  const { text = "Edit me...", tag = "p", formatting = {} } = block.content;
  
  const Tag = tag;
  const textStyles = {
    ...block.styles,
    fontWeight: formatting.bold ? 'bold' : block.styles?.fontWeight,
    fontStyle: formatting.italic ? 'italic' : 'normal',
    textDecoration: formatting.underline ? 'underline' : 'none',
  };

  return (
    <Tag style={textStyles} className="leading-relaxed">
      {text}
    </Tag>
  );
};

// Enhanced ButtonBlock.js
const ButtonBlock = ({ block }) => {
  const { label = "Button", url = "#", variant = "primary", openNewTab = false } = block.content;
  
  const baseStyles = "inline-block px-6 py-3 font-medium rounded-md transition-all duration-200";
  
  const variantStyles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-600 text-white hover:bg-gray-700", 
    outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white",
    ghost: "text-blue-600 hover:bg-blue-50"
  };

  return (
    <div>
      <a
        href={url}
        target={openNewTab ? "_blank" : "_self"}
        rel={openNewTab ? "noopener noreferrer" : ""}
        className={`${baseStyles} ${variantStyles[variant]}`}
        style={block.styles}
      >
        {label}
      </a>
    </div>
  );
};

// Enhanced ImageBlock.js  
const ImageBlock = ({ block }) => {
  const { src, alt = "", size = "medium" } = block.content;
  
  const sizeMap = {
    small: { maxWidth: '300px' },
    medium: { maxWidth: '600px' },
    large: { maxWidth: '900px' },
    full: { width: '100%' }
  };

  const imageStyles = {
    ...block.styles,
    ...sizeMap[size],
    height: 'auto',
    display: 'block',
  };

  const imageSrc = src || "https://via.placeholder.com/400x200?text=Image";

  return (
    <div className="text-center">
      <img
        src={imageSrc}
        alt={alt}
        style={imageStyles}
        className="rounded-lg mx-auto"
        onError={(e) => {
          e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y3ZjdmNyIgc3Ryb2tlPSIjZGRkIiBzdHJva2Utd2lkdGg9IjEiLz4KICA8dGV4dCB4PSIyMDAiIHk9IjEwNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE2IiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5JbWFnZSBub3QgZm91bmQ8L3RleHQ+Cjwvc3ZnPg==';
        }}
      />
      {alt && (
        <p className="text-sm text-gray-500 mt-2 italic">{alt}</p>
      )}
    </div>
  );
};

export { CardBlock, ListBlock, DividerBlock, TextBlock, ButtonBlock, ImageBlock };