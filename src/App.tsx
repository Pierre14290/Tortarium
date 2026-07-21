import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Mathematics from './pages/Mathématiques/Mathematics';
import Physics from './pages/Physique/Physics';
import Engineering from './pages/Ingénierie/Engineering';
import Tools from './pages/Outils/Tools';
import About from './pages/About';
import MechanicsClassique from './pages/Physique/Mécanique Classique/MechanicsClassique';
import VTTBrakeProject from './pages/Ingénierie/VTTBrakeProject';
import Stories from './pages/Histoires/Stories';
import HermieStory from './pages/Histoires/HermieStory';
import AlgebrePage from './pages/Mathématiques/Algèbre/AlgebrePage';
import MathMap from './components/MathMap';
import MechanicsClassiquePage from './pages/Physique/Mécanique Classique/MechanicsClassiquePage';
import AnalysePage from './pages/Mathématiques/Analyse/AnalysePage';
import EquaDiffOrdre1 from './pages/Mathématiques/Analyse/EquaDiffOrdre1';
import Groupe from './pages/Mathématiques/Algèbre/Groupe';
import QCMGroupe from './pages/Mathématiques/Algèbre/QCMGroupe';
import Hyperbolique from './pages/Mathématiques/Algèbre/Hyperbolique';
import QCMMécaniqueClassique from './pages/QCMMécaniqueClassique';
import EquaDiffOrdre1Exercices1 from './pages/Mathématiques/Analyse/EquaDiffOrdre1Exercices1';
import QCMEquaDiffOrdre1 from './pages/Mathématiques/Analyse/QCMEquaDiffOrdre1';
import FormulaireDérivées from './pages/Mathématiques/Analyse/FormulaireDérivées';
import TemplatePLAN from './pages/Ingénierie/TemplatePLAN';
import HS1 from './pages/Histoires/HS1';
import DeuxPommesTroisPains from './pages/Outils/Jeux/2Pommes3Pains';

function App() {
  return (
    <Router basename="/Tortarium">
      <div className="min-h-screen bg-slate-900 text-slate-100">
        <Navbar />
        <main>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mathematics" element={<Mathematics />} />
            <Route path="/physics" element={<Physics />} />
            <Route path="/engineering" element={<Engineering />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/about" element={<About />} />
            <Route path="/physics/mechanics" element={<MechanicsClassique />} />
            <Route
              path="/engineering/vtt-brake"
              element={<VTTBrakeProject />}
            />
            <Route path="/stories/hermie-triangles" element={<HermieStory />} />
            <Route path="/stories/hors_serie_1" element={<HS1 />} />
            <Route path="/domaine/algebre" element={<AlgebrePage />} />
            <Route path="/" element={<MathMap />} />
            <Route
              path="/domaine/mechanics"
              element={<MechanicsClassiquePage />}
            />
            <Route path="/domaine/analyse" element={<AnalysePage />} />
            <Route
              path="/maths/equa_diff_ordre_1"
              element={<EquaDiffOrdre1 />}
            />
            <Route path="/maths/groupe" element={<Groupe />} />
            <Route path="/maths/exercices/groupe_qcm" element={<QCMGroupe />} />
            <Route
              path="/maths/exercices/hyperbolique"
              element={<Hyperbolique />}
            />
            <Route
              path="/physics/exercices/QCMMécaniqueClassique"
              element={<QCMMécaniqueClassique />}
            />
            <Route
              path="/maths/exercices/equa_diff_ordre_1_exercices_1"
              element={<EquaDiffOrdre1Exercices1 />}
            />
            <Route
              path="/maths/exercices/equa_diff_ordre_1_qcm"
              element={<QCMEquaDiffOrdre1 />}
            />
            <Route
              path="/maths/fiches/formulaire_dérivées"
              element={<FormulaireDérivées />}
            />
            <Route
              path="/engineering/template_plan"
              element={<TemplatePLAN />}
            />
            <Route
              path="/jeux/2Pommes3Pains"
              element={<DeuxPommesTroisPains />}
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
