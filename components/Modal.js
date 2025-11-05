"use client";

export default function Modal({ isOpen, onClose, title, content }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-2xl w-11/12 md:w-2/3 border border-purple-600/40 max-h-[80vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6 text-purple-400">{title}</h2>
        <ul className="space-y-2 text-gray-300 list-disc pl-6">{content}</ul>
        <div className="mt-8 text-center">
          <button
            onClick={onClose}
            className="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-lg text-white font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
