import React from 'react';

function TaskIcons({ icon, size = 20, color = 'white', className = '' }) {
  const styledIcon = React.isValidElement(icon)
    ? React.cloneElement(icon, { size: size, color: color })
    : icon;

  const defaultClasses = 'mx-2 p-2 rounded hover:bg-gray-500 cursor-pointer transition-colors flex items-center justify-center';

  return (
    <div className={`${defaultClasses} ${className}`}>
      {styledIcon}
    </div>
  );
}

export default TaskIcons;
