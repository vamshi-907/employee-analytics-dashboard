import { useLocation, useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";

function BarGraph() {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state || [];

  const chartData = data.slice(0, 10).map((emp) => ({
    name: emp[0],
    salary: parseInt(emp[5].replace(/[$,]/g, "")),
  }));

  return (
    <div className="min-h-screen p-10 text-white">

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="backdrop-blur-xl bg-white/10 p-8 rounded-2xl border border-white/20"
      >
        <div className="flex justify-between mb-6">
          <h2 className="text-3xl font-bold">
            Salary Analytics
          </h2>

          <button
            onClick={() => navigate("/list")}
            className="px-5 py-2 bg-indigo-600 rounded-lg"
          >
            Back
          </button>
        </div>

        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip />
            <Bar dataKey="salary" fill="#8b5cf6" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

    </div>
  );
}

export default BarGraph;