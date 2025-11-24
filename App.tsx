import React, { useState } from 'react';
import { MemoryRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LearnerDashboard } from './pages/LearnerDashboard';
import { DayDetail } from './pages/DayDetail';
import { Supplies } from './pages/Supplies';
import { InstructorDashboard } from './pages/InstructorDashboard';
import { UserRole, Language, LearnerStats } from './types';
import { INITIAL_DAYS, SUPPLIES_DATA } from './constants';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.LEARNER);
  const [lang, setLang] = useState<Language>(Language.EN);
  const [stats, setStats] = useState<LearnerStats>({
    xp: 350,
    level: 'Storyteller',
    streak: 3,
    completedDays: 1
  });
  
  // Global State for simplicity in this demo
  const [days, setDays] = useState(INITIAL_DAYS);
  const [supplies, setSupplies] = useState(SUPPLIES_DATA);

  const toggleLang = () => setLang(prev => prev === Language.EN ? Language.HI : Language.EN);

  return (
    <MemoryRouter initialEntries={['/']}>
      <div className="min-h-screen bg-bg text-text font-body selection:bg-secondary selection:text-white">
        <Routes>
          <Route path="/" element={
            <Layout role={role} setRole={setRole} lang={lang} toggleLang={toggleLang} stats={stats}>
               {role === UserRole.LEARNER ? 
                  <LearnerDashboard days={days} stats={stats} lang={lang} /> : 
                  <Navigate to="/instructor" />
               }
            </Layout>
          } />
          
          <Route path="/day/:dayId" element={
            <Layout role={role} setRole={setRole} lang={lang} toggleLang={toggleLang} stats={stats}>
              <DayDetail days={days} setDays={setDays} setStats={setStats} lang={lang} />
            </Layout>
          } />

          <Route path="/supplies" element={
            <Layout role={role} setRole={setRole} lang={lang} toggleLang={toggleLang} stats={stats}>
              <Supplies supplies={supplies} setSupplies={setSupplies} lang={lang} />
            </Layout>
          } />

           <Route path="/instructor" element={
            <Layout role={role} setRole={setRole} lang={lang} toggleLang={toggleLang} stats={stats}>
              <InstructorDashboard lang={lang} />
            </Layout>
          } />
        </Routes>
      </div>
    </MemoryRouter>
  );
};

export default App;