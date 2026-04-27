import "@styles/Header.css";
import "@styles/Footer.css";
import "@styles/Body_Connect.css";

import Header from "@components/Element_page/header";
import Body from "@components/Element_page/body_connect";
import Footer from "@components/Element_page/footer";
import StarBackground from "@components/Element_page/StarBackground";
import BackButton from "@components/BackButton/Back_Button";

function ConnectPage() {
  return (
    <>
      <StarBackground />
      <Header type={ "LOBBY" } />
      <BackButton />
      <Body />
      <Footer />
    </>
  );
}

export default ConnectPage;
