// apps/web/src/App.tsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Journal from "./pages/Journal";
import Chat from "./pages/Chat";
import Report from "./pages/Report";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ marginBottom: "16px" }}>
        <Link to="/" style={{ marginRight: "12px" }}>Home</Link>
        <Link to="/dashboard" style={{ marginRight: "12px" }}>Dashboard</Link>
        <Link to="/login" style={{ marginRight: "12px" }}>Login</Link>
        <Link to="/journal" style={{ marginRight: "12px" }}>Journal</Link>
        <Link to="/chat" style={{ marginRight: "12px" }}>Chat</Link>
        <Link to="/report">Report</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/report" element={<Report />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;