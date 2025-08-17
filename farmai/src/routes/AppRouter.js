import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import AppNavbar from "../components/navbar/NavBar";
import Home from "../views/home/Home";
import Chat from "../views/chatbot/Chat";
import DiseaseDetection from "../views/diseasae-detection/DiseaseDetection";

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <AppNavbar />
              <Home />
            </>
          }
        />
        <Route path="/chat" element={<Chat />} />
        <Route path="/disease" element={<DiseaseDetection />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;
