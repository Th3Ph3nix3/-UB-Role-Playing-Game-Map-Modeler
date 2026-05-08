import '@styles/style.css';
import '@styles/colors.css';
import '@fonts/fonts.css';

import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import RegisterPage from '@pages/Register_Page'
import ConnectPage from '@pages/Connect_Page'
import Contact from '@pages/Contact_Page'
import Accueil from "@pages/Accueil_Page";
import Lobby from "@pages/Lobby_Page";
import WorkInProgress from '@pages/Work_In_Progress_Page';
import LobbyCreate from '@pages/Lobby_Create_Page'
import LobbyJoin from '@pages/Lobby_Join_Page';
import { Parametres } from "@pages/Parametres_Page";
import { ReinitialiserMdp } from "@pages/ReinitialiserMdp_Page";
import { Maps } from '@pages/Maps.tsx';
import PrivacyPolicy from '@pages/PrivacyPolicy_Page';
import TermsService from '@pages/Terms_of_Service_Page';
import Copywrite from '@pages/Copywrite_Page';
import Cookies from '@pages/Cookies_Page';
import Accessibility from '@pages/Accessibility_Page';
import CommunityRules from '@pages/CommunityRules_Page';
import Help from '@pages/Help_Page';
import FAQ from '@pages/FAQ_Page';
import Team from '@pages/Team_Page';

import { UserProvider } from '@components/context/UserInfoContext';
import { GameProvider } from "@components/context/GameInfoContext";

import FormJoinGame from '@components/Element_page/Form-JoinGame';
import FormCreerPartie from '@components/Element_page/Form-CreerPartie';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Accueil />
  },
  {
    path: "/lobby",
    element: <Lobby />
  },
  {
    path: "/Parametres",
    element: <Parametres />
  },
  {
    path: "/ReinitialiserMdp",
    element: <ReinitialiserMdp />
  },
  {
    path: "/Register",
    element: <RegisterPage />
  },
  {
    path: "/Login",
    element: <ConnectPage />
  },
  {
    path: "/Contact",
    element: <Contact />
  },
  {
    path: "/Maps",
    element: <Maps />
  },
  {
    path: "/Your-Collection",
    element: <LobbyCreate />
  },
  {
    path: "/Join",
    element: <LobbyJoin />
  },
  {
    path: "/RejoindrePartie",
    element: <FormJoinGame />
  },
  {
    path: "/CreerPartie",
    element: <FormCreerPartie />
  },
  {
    path: "/PrivacyPolicy",
    element: <PrivacyPolicy />
  },
  {
    path: "/WorkInProgress",
    element: <WorkInProgress />,
  },
  {
    path: "/Termes_of_Services",
    element: <TermsService />
  },
  {
    path: "/Copywrite",
    element: <Copywrite />
  },
  {
    path: "/Cookies",
    element: <Cookies />
  },
  {
    path: "/Accessibility",
    element: <Accessibility />
  },
  {
    path: "/CommunityRules",
    element: <CommunityRules />
  },
  {
    path: "/Help",
    element: <Help />
  },
  {
    path: "/FAQ",
    element: <FAQ />
  },
  {
    path: "/Team",
    element: <Team />
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <UserProvider>
      <GameProvider>
        <RouterProvider router={router} />
      </GameProvider>
    </UserProvider>
  </StrictMode>
);
