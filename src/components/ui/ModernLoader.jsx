// src/components/ModernLoader.jsx
import React from 'react';

const ModernLoader = ({ color = 'green', size = 'md', text = 'Loading' }) => {
  // Base classes for each dot
  const dotBaseClasses = `rounded-full animate-pulse`;

  // Determine dot size based on 'size' prop
  let dotSizeClasses;
  switch (size) {
    case 'sm': dotSizeClasses = 'w-2 h-2'; break;
    case 'lg': dotSizeClasses = 'w-4 h-4'; break;
    case 'xl': dotSizeClasses = 'w-5 h-5'; break;
    case 'md':
    default: dotSizeClasses = 'w-3 h-3'; break;
  }

  // Determine dot color based on 'color' prop (defaulting to green for your scheme)
  let dotColorClasses;
  switch (color) {
    case 'blue': dotColorClasses = 'bg-blue-500'; break;
    case 'red': dotColorClasses = 'bg-red-500'; break;
    case 'purple': dotColorClasses = 'bg-purple-500'; break;
    case 'green':
    default: dotColorClasses = 'bg-green-600'; break; // Using green-600 as per your scheme
  }

  return (
    <div className="flex items-center justify-center space-x-2">
      {/* Dot 1 */}
      <div className={`${dotBaseClasses} ${dotSizeClasses} ${dotColorClasses}`} style={{ animationDelay: '0s' }}></div>
      {/* Dot 2 */}
      <div className={`${dotBaseClasses} ${dotSizeClasses} ${dotColorClasses}`} style={{ animationDelay: '0.2s' }}></div>
      {/* Dot 3 */}
      <div className={`${dotBaseClasses} ${dotSizeClasses} ${dotColorClasses}`} style={{ animationDelay: '0.4s' }}></div>
      {/* Optional Text */}
      {text && (
        <span className={`ml-3 text-gray-600 ${
          size === 'lg' ? 'text-lg' : size === 'xl' ? 'text-xl' : 'text-base'
        }`}>
          {text}...
        </span>
      )}
    </div>
  );
};

export default ModernLoader;