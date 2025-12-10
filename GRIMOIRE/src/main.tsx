import ConnectPage from './Connect_Page'
import RegisterPage from './Register_Page'
import Contact from './Contact_Page'
import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Accueil from "./Accueil_Page";
import Lobby from "./Lobby_Page";
import { Parametres } from "./Parametres_Page";
import { ReinitialiserMdp } from "./ReinitialiserMdp_Page";

import './CSS/Style.css';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Accueil />,
  },
  {
    path: "/lobby",
    element: <Lobby />,
  },
  {
    path: "/Parametres",
    element: <Parametres />,
  },
  {
    path: "/ReinitialiserMdp",
    element: <ReinitialiserMdp />
  },
  {
    path: "/Connect",
    element: <ConnectPage />
  },
  {
    path: "/Register",
    element: <RegisterPage />
  },
  {
    path: "/Contact",
    element: <Contact />
  }
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
