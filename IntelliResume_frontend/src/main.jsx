import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import About from "./pages/About";
import Home from "./pages/Home";
import Root from "./pages/Root";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import { Toaster } from "react-hot-toast";
import GenerateResume from "./pages/GenerateResume";
import LoginPage from "./pages/LoginPage";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";



createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
    <Toaster/>
    <Routes>
      <Route path = "/" element ={<Root/>}>
        <Route path="" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="contact" element={<Contact />} />
        <Route path="generate-resume" element={<GenerateResume />} />
        <Route path="LoginPage" element={<LoginPage/>} />
        <Route path="PrivacyPolicy" element={<PrivacyPolicy/>} />
        <Route path ="TermsOfService" element={<TermsOfService/>} />


      </Route>
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
