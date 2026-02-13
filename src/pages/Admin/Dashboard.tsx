import AdminLayout from "./AdminLayout";
import StatCard from "./components/StatCard";

const Dashboard: React.FC = () => {
  return (
    <AdminLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Orders" value={120} />
        <StatCard title="Total Revenue" value="₦4,500,000" />
        <StatCard title="Total Products" value={45} />
      </div>

      <div className="mt-10 bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4 text-[#7c3f00]">
          Recent Orders
        </h3>

        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2">Order ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="py-3">#0012</td>
              <td>John Doe</td>
              <td>₦120,000</td>
              <td className="text-green-600 font-medium">Delivered</td>
            </tr>

            <tr className="border-b">
              <td className="py-3">#0013</td>
              <td>Mary James</td>
              <td>₦85,000</td>
              <td className="text-yellow-600 font-medium">Pending</td>
            </tr>

            <tr>
              <td className="py-3">#0014</td>
              <td>Samuel Wilson</td>
              <td>₦200,000</td>
              <td className="text-red-600 font-medium">Cancelled</td>
            </tr>
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
