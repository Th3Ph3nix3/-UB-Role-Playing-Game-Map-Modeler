import '@styles/Body_Contact.css';

import Header from "@components/Element_page/header.tsx";
import Footer from "@components/Element_page/footer.tsx";
import Body from "@components/Element_page/body_contact.tsx";
import StarBackground from '@components/Element_page/StarBackground';
import BackButton from '@components/BackButton/Back_Button';

export default function Contact() {
  return <>
    <StarBackground />
    <Header type={"LANDING"}/>
    <BackButton />
    <Body />
    <Footer />
  </>
}
