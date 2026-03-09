import React from 'react';

const BackButton = () => {
  const handleBackClick = () => {
    if (window.history.length > 2) {
      // If there's history, go back
      window.history.back();
    } else {
      // If no history, redirect to domain root
      const currentUrl = window.location.href;
      const url = new URL(currentUrl);
      window.location.href = `${url.protocol}//${url.hostname}`;
    }
  };

  return (
    <button
      onClick={handleBackClick}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-slate-700 shadow-md hover:shadow-xl transition-all duration-300 ease-in-out flex items-center justify-center group"
      aria-label="Go back"
    >
      <svg
        className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform duration-200"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 19l-7-7 7-7"
        />
      </svg>
    </button>
  );
};

export default BackButton;