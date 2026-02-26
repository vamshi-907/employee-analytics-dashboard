import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Webcam from "react-webcam";
import { useRef } from "react";

function Details() {
  const location = useLocation();
  const navigate = useNavigate();
  const webcamRef = useRef(null);
  const emp = location.state;

  if (!emp) return <div className="text-white p-10">No Data</div>;

  const capture = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    navigate("/photo", { state: imageSrc });
  };

  return (
    <div className="min-h-screen p-10 text-white">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="backdrop-blur-xl bg-white/10 p-8 rounded-2xl border border-white/20 shadow-xl mb-8"
      >
        <h1 className="text-3xl font-bold mb-6">{emp[0]}</h1>

        <div className="grid md:grid-cols-2 gap-4 text-lg">
          <p>💼 {emp[1]}</p>
          <p>📍 {emp[2]}</p>
          <p>🏢 Office Code: {emp[3]}</p>
          <p>📅 Joined: {emp[4]}</p>
          <p className="text-indigo-400 font-semibold">
            💰 {emp[5]}
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="backdrop-blur-xl bg-white/10 p-6 rounded-2xl border border-white/20"
      >
        <h2 className="text-xl font-semibold mb-4">
          Capture Verification Photo
        </h2>

        <Webcam
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          className="rounded-xl mb-4"
        />

        <div className="flex gap-4">
          <button
            onClick={capture}
            className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg"
          >
            Capture
          </button>

          <button
            onClick={() => navigate("/list")}
            className="px-6 py-2 bg-gray-700 rounded-lg"
          >
            Back
          </button>
        </div>
      </motion.div>

    </div>
  );
}

export default Details;