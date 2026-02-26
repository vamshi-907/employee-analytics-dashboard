import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function List() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .post("https://backend.jotish.in/backend_dev/gettabledata.php", {
        username: "test",
        password: "123456",
      })
      .then((res) => {
        setData(res?.data?.TABLE_DATA?.data || []);
      });
  }, []);

  const filtered = data.filter((emp) =>
    emp[0].toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen p-10 text-white">

      {/* Top Bar */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold tracking-wide">
          Employee Dashboard
        </h1>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/bargraph", { state: data })}
            className="px-5 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-700"
          >
            Analytics
          </button>

          <button
            onClick={() => navigate("/map", { state: data })}
            className="px-5 py-2 bg-purple-600 rounded-lg hover:bg-purple-700"
          >
            Map
          </button>

          <button
            onClick={() => {
              localStorage.removeItem("auth");
              navigate("/");
            }}
            className="px-5 py-2 bg-red-600 rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="backdrop-blur-lg bg-white/10 p-6 rounded-xl border border-white/20">
          <h3>Total Employees</h3>
          <p className="text-3xl font-bold">{data.length}</p>
        </div>

        <div className="backdrop-blur-lg bg-white/10 p-6 rounded-xl border border-white/20">
          <h3>Unique Cities</h3>
          <p className="text-3xl font-bold">
            {[...new Set(data.map(emp => emp[2]))].length}
          </p>
        </div>

        <div className="backdrop-blur-lg bg-white/10 p-6 rounded-xl border border-white/20">
          <h3>Highest Salary</h3>
          <p className="text-3xl font-bold">
            $
            {Math.max(
              ...data.map(emp =>
                parseInt(emp[5].replace(/[$,]/g, ""))
              )
            ).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search employee..."
        className="mb-8 p-3 w-full md:w-1/3 bg-white/20 rounded-lg outline-none"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        {filtered.map((emp, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="backdrop-blur-lg bg-white/10 p-6 rounded-2xl border border-white/20 cursor-pointer"
            onClick={() =>
              navigate(`/details/${index}`, { state: emp })
            }
          >
            <h2 className="text-xl font-bold mb-3">{emp[0]}</h2>
            <p>{emp[1]}</p>
            <p>{emp[2]}</p>
            <p className="text-indigo-400 font-semibold">{emp[5]}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default List;