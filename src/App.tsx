import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";

import HomePage from "./pages/home";
import AboutPage from "./pages/about";
import WhatWeDoPage from "./pages/what-we-do";
import ProjectsPage from "./pages/ProjectsPage";
import PartnershipsPage from "./pages/partnerships";
import ContactPage from "./pages/contact";
import SubmitOpportunityPage from "./pages/submit-opportunity";
import PrivacyPolicyPage from "./pages/privacy-policy";
import TermsOfUsePage from "./pages/terms-of-use";
import LegalDisclaimerPage from "./pages/legal-disclaimer";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<AboutPage />} path="/about" />
        <Route element={<WhatWeDoPage />} path="/what-we-do" />
        <Route element={<ProjectsPage />} path="/projects" />
        <Route element={<PartnershipsPage />} path="/partnerships" />
        <Route element={<ContactPage />} path="/contact" />
        <Route element={<SubmitOpportunityPage />} path="/submit-an-opportunity" />
        <Route element={<PrivacyPolicyPage />} path="/privacy-policy" />
        <Route element={<TermsOfUsePage />} path="/terms-of-use" />
        <Route element={<LegalDisclaimerPage />} path="/legal-disclaimer" />
        <Route element={<HomePage />} path="*" />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
