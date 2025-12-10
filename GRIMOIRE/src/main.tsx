import '@styles/style.css';

import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import ConnectPage from '@pages/Connect_Page'
import RegisterPage from '@pages/Register_Page'
import Contact from '@pages/Contact_Page'
import Accueil from "@pages/Accueil_Page";
import Lobby from "@pages/Lobby_Page";
import { Parametres } from "@pages/Parametres_Page";
import { ReinitialiserMdp } from "@pages/ReinitialiserMdp_Page";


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
