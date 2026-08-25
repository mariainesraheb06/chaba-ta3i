// apps/web/src/App.tsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Journal from "./pages/Journal";
import Chat from "./pages/Chat";
import Report from "./pages/Report";
import TestUpload from "./pages/TestUpload";
import Profile from "./pages/Profile";
import Community from "./pages/Community";
import Boards from "./pages/Boards";
import BoardDetail from "./pages/BoardDetail";
import CycleTracker from "./pages/CycleTracker";
import LocationRecs from "./pages/LocationRecs";
import NotificationBell from "./components/NotificationBell";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ marginBottom: "16px", display: "flex", alignItems: "center" }}>
        <Link to="/" style={{ marginRight: "12px" }}>Home</Link>
        <Link to="/dashboard" style={{ marginRight: "12px" }}>Dashboard</Link>
        <Link to="/login" style={{ marginRight: "12px" }}>Login</Link>
        <Link to="/journal" style={{ marginRight: "12px" }}>Journal</Link>
        <Link to="/chat" style={{ marginRight: "12px" }}>Chat</Link>
        <Link to="/report" style={{ marginRight: "12px" }}>Report</Link>
        <Link to="/community" style={{ marginRight: "12px" }}>Community</Link>
        <Link to="/boards" style={{ marginRight: "12px" }}>Boards</Link>
        <Link to="/cycle" style={{ marginRight: "12px" }}>Cycle</Link>
        <Link to="/nearby" style={{ marginRight: "12px" }}>Nearby</Link>
        <Link to="/profile" style={{ marginRight: "12px" }}>Profile</Link>
        <Link to="/test-upload" style={{ marginRight: "12px" }}>Test Upload</Link>
        <NotificationBell />
      </nav>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/report" element={<Report />} />
        <Route path="/community" element={<Community />} />
        <Route path="/boards" element={<Boards />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/test-upload" element={<TestUpload />} />
        <Route path="/boards/:id" element={<BoardDetail />} />
        <Route path="/cycle" element={<CycleTracker />} />
        <Route path="/nearby" element={<LocationRecs />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;