// apps/web/src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar";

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
      <Navbar />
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