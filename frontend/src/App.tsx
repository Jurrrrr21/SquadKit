import { BrowserRouter, Routes, Route } from "react-router-dom"
import MainLayout from './components/layout/MainLayout';
import './App.css';
import Dashboard from "./pages/Dashboard";
import CoachDashboard from "./pages/CoachDashboard";
import PlayerDashboard from "./pages/PlayerDashboard";

export default function App() {
  const userRole = 'admin';
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={
            userRole === 'admin' ? <Dashboard/> : 
            userRole === 'coach' ? <CoachDashboard/> :
            <PlayerDashboard/> 
          }/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
