import Header from "@components/Element_page/header.tsx";
import Footer from "@components/Element_page/footer.tsx";
import Body from "@components/Element_page/body_TermsService.tsx";

import StarBackground from '@components/Element_page/StarBackground';

import "@components/BackButton/Back_Button.css"
import "@styles/Body_OtherPage.css"

export default function TermsService() {
  return <>
    <StarBackground />
    <Header type={ "LOBBY" }/>
    <Body />
    <Footer />
  </>
}