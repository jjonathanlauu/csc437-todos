import { useRef } from "react";

function Modal({ headerLabel, isOpen, onCloseRequested, children }) {
  const dialogRef = useRef(null);

  if (!isOpen) return null;

  function handleOverlayClick(e) {
    if (dialogRef.current && !dialogRef.current.contains(e.target)) {
      onCloseRequested();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={handleOverlayClick}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-md rounded-lg bg-white p-4 shadow-lg"
      >
        <header className="mb-4 flex items-center justify-between border-b pb-2">
          <h2 className="text-lg font-semibold">{headerLabel}</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onCloseRequested}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </header>

        {children}
      </div>
    </div>
  );
}

export default Modal;
