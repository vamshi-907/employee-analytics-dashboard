import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function PhotoResult() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white">

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="backdrop-blur-xl bg-white/10 p-8 rounded-2xl border border-white/20 shadow-xl text-center"
      >
        <h2 className="text-2xl font-bold mb-6">
          Captured Photo
        </h2>

        <img
          src={location.state}
          alt="Captured"
          className="rounded-xl shadow-lg mb-6"
        />

        <button
          onClick={() => navigate("/list")}
          className="px-6 py-2 bg-indigo-600 rounded-lg"
        >
          Back to Dashboard
        </button>
      </motion.div>

    </div>
  );
}

export default PhotoResult;