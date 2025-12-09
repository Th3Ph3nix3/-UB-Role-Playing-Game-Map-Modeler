import { createRoot } from 'react-dom/client'
import ConnectPage from './Connect_Page'
import RegisterPage from './Register_Page'
import Contact from './Contact_Page'
import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Accueil from "./Accueil";
import Lobby from "./Lobby";
import { Parametres } from "./Parametres";
import { ReinitialiserMdp } from "./ReinitialiserMdp";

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
    element: <ReinitialiserMdp/>
  }
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
