import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import List from "./pages/List";
import Details from "./pages/Details";
import PhotoResult from "./pages/PhotoResult";
import BarGraph from "./pages/BarGraph";
import MapView from "./pages/MapView";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Route */}
        <Route path="/" element={<Login />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/list" element={<List />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/photo" element={<PhotoResult />} />
          <Route path="/bargraph" element={<BarGraph />} />
          <Route path="/map" element={<MapView />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;