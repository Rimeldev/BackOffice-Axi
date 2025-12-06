// src/components/Loader.jsx
export default function Loader() {
  return (
    <div className="flex justify-center items-center h-full py-20">
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-[#E8B51E] rounded-full animate-spin"></div>
        <p className="text-gray-500 text-sm mt-3">Chargement en cours...</p>
      </div>
    </div>
  );
}
