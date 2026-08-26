// apps/web/src/App.tsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { lazy, Suspense } from "react";
import NotificationBell from "./components/NotificationBell";

// Lazy imports — each page's code only downloads when the user actually navigates to it.
const Landing = lazy(() => import("./pages/Landing"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Login = lazy(() => import("./pages/Login"));
const Journal = lazy(() => import("./pages/Journal"));
const Chat = lazy(() => import("./pages/Chat"));
const Report = lazy(() => import("./pages/Report"));
const TestUpload = lazy(() => import("./pages/TestUpload"));
const Profile = lazy(() => import("./pages/Profile"));
const Community = lazy(() => import("./pages/Community"));
const Boards = lazy(() => import("./pages/Boards"));
const BoardDetail = lazy(() => import("./pages/BoardDetail"));
const CycleTracker = lazy(() => import("./pages/CycleTracker"));
const LocationRecs = lazy(() => import("./pages/LocationRecs"));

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

      {/* Suspense shows a fallback while a lazy-loaded page's code is downloading */}
      <Suspense fallback={<p className="text-center text-gray-400 mt-10">Loading...</p>}>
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
      </Suspense>
    </BrowserRouter>
  );
}
export default App;