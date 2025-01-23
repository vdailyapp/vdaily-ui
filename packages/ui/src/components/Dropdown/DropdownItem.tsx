import React from 'react';

const DropdownItem = () => {
  return (
    <button
      className={`
                  flex w-full items-center border-b border-gray-100 px-4
                  py-2 text-sm
                  transition-colors
                  duration-200 last:border-b-0 focus:outline-none
                `}
      onClick={() => {
        console.log('Clicked on: ', item.text);
      }}
    ></button>
  );
};

export default DropdownItem;
