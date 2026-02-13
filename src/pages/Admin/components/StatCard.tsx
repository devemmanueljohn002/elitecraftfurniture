interface StatCardProps {
  title: string;
  value: string | number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md flex flex-col gap-2">
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-2xl font-bold text-[#7c3f00]">{value}</h2>
    </div>
  );
};

export default StatCard;
