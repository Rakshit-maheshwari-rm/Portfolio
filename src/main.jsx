import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Notfound from './pages/Notfound';
import Index from './pages/Index';
import { MotionConfig } from "motion/react";

createRoot(document.getElementById('root')).render(
  <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Index />} />
        <Route path='*' element={<Notfound />} />
      </Routes>
    </BrowserRouter>
  </MotionConfig>
)
