const Topbar: React.FC = () => {
  return (
    <div className="bg-white shadow-sm p-4 flex justify-between items-center">
      <h1 className="text-lg font-semibold text-[#7c3f00]">
        Admin Dashboard
      </h1>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600">Admin</span>
        <div className="w-8 h-8 bg-orange-600 rounded-full"></div>
      </div>
    </div>
  );
};

export default Topbar;
