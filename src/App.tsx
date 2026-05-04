import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { MainLayout } from './components/layout/MainLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { Monitoring } from './pages/admin/Monitoring';
import { UserManagement } from './pages/admin/UserManagement';
import { DocumentVerification } from './pages/admin/DocumentVerification';
import { Reports } from './pages/admin/Reports';
import { AdviserDashboard } from './pages/adviser/AdviserDashboard';
import { StudentDashboard } from './pages/student/StudentDashboard';
import { Requirements } from './pages/student/Requirements';
import { DTR } from './pages/student/DTR';
import { Journal } from './pages/student/Journal';
import { Resume } from './pages/student/Resume';
import { MOA } from './pages/student/MOA';
import { Endorsement } from './pages/student/Endorsement';
import { LetterOfConsent } from './pages/student/LetterOfConsent';
import { Evaluation } from './pages/student/Evaluation';
import { TrainingPlan } from './pages/student/TrainingPlan';
import { Completion } from './pages/student/Completion';
import { ReviewDocs } from './pages/adviser/ReviewDocs';
import { DocumentReviewSession } from './pages/adviser/DocumentReviewSession';
import { Approvals } from './pages/adviser/Approvals';
import { Notifications } from './pages/Notifications';
import { DocumentSubmission } from './pages/student/DocumentSubmission';
import { Profile } from './pages/Profile';
import { User, Role } from './types';

// Mock simple sub-pages for this prototype
const Placeholder = ({ name }: { name: string }) => (
  <div className="flex flex-col items-center justify-center min-h-[400px] border border-dashed border-zinc-200 dark:border-zinc-800">
    <h2 className="text-4xl font-semibold uppercase text-zinc-300">{name}</h2>
    <p className="text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-wide mt-2">Prototype Implementation Pending</p>
  </div>
);

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('practicum_session');
      if (saved) {
        setUser(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to parse session', e);
      localStorage.removeItem('practicum_session');
    }
    setLoading(false);
  }, []);

  const handleLogin = (role: Role, username: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      username,
      name: role === 'student' ? 'John Dwayne B. Guaniso' : role.charAt(0).toUpperCase() + role.slice(1) + ' User',
      role,
      email: `${username}@practicum.edu`
    };
    localStorage.setItem('practicum_session', JSON.stringify(newUser));
    setUser(newUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('practicum_session');
    setUser(null);
  };

  if (loading) return null;

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={!user ? <Login onLogin={handleLogin} /> : <Navigate to={`/${user.role}`} />} 
        />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<MainLayout user={user} onLogout={handleLogout} />}>
          <Route index element={<AdminDashboard />} />
          <Route path="monitoring" element={<Monitoring />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="advisers" element={<UserManagement />} />
          <Route path="students" element={<UserManagement />} />
          <Route path="documents" element={<DocumentVerification />} />
          <Route path="documents/:id" element={<DocumentReviewSession />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Placeholder name="Settings" />} />
          <Route path="profile" element={<Profile user={user} />} />
        </Route>

        {/* Adviser Routes */}
        <Route path="/adviser" element={<MainLayout user={user} onLogout={handleLogout} />}>
          <Route index element={<AdviserDashboard />} />
          <Route path="students" element={<UserManagement />} />
          <Route path="review" element={<ReviewDocs />} />
          <Route path="review/:id" element={<DocumentReviewSession />} />
          <Route path="approvals" element={<Approvals />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile user={user} />} />
        </Route>

        {/* Student Routes */}
        <Route path="/student" element={<MainLayout user={user} onLogout={handleLogout} />}>
          <Route index element={<StudentDashboard />} />
          <Route path="resume" element={<Resume />} />
          <Route path="consent" element={<LetterOfConsent />} />
          <Route path="moa" element={<MOA />} />
          <Route path="endorsement" element={<Endorsement />} />
          <Route path="dtr" element={<DTR />} />
          <Route path="journal" element={<Journal />} />
          <Route path="training-plan" element={<TrainingPlan />} />
          <Route path="evaluation" element={<Evaluation />} />
          <Route path="completion" element={<Completion />} />
          <Route path="progress" element={<Placeholder name="Progress Tracker" />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile user={user} />} />
        </Route>

        <Route path="*" element={<Navigate to={user ? `/${user.role}` : "/login"} />} />
      </Routes>
    </BrowserRouter>
  );
}
