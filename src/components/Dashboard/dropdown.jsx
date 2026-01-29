import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const CustomDropdown = ({ selectedField, setSelectedField }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const options = [
    { value: 'n', label: 'Nom' },
    { value: 'p', label: 'Prénom' },
    { value: 'cat', label: 'Catégorie' },
    { value: 'date', label: 'Date' },
    { value: 'tel', label: 'Téléphone' },
  ];

  const handleOptionClick = (value) => {
    setSelectedField(value);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative w-32" ref={dropdownRef}>
      <button
        className="flex items-center justify-between w-full px-2 py-2 text-left bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="block truncate text-sm font-medium text-gray-700">
          {options.find(opt => opt.value === selectedField)?.label || 'Sélectionner'}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isOpen ? 'transform rotate-180' : ''}`}
        />
      </button>
      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white rounded-md shadow-lg">
          <ul className="py-1 overflow-auto text-base rounded-md max-h-60 focus:outline-none sm:text-sm">
            {options.map((option) => (
              <li
                key={option.value}
                className="group text-gray-900 cursor-default select-none relative py-2 pl-3 pr-9 hover:bg-indigo-500 transition-colors duration-200"
                onClick={() => handleOptionClick(option.value)}
              >
                <span className="block truncate text-sm font-medium group-hover:text-white">
                  {option.label}
                </span>
                {selectedField === option.value && (
                  <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-indigo-600 group-hover:text-white">
                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CustomDropdown;