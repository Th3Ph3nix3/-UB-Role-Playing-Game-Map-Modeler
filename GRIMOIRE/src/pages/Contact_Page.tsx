import '@styles/Body_Contact.css';

import Header from "@components/Element_page/header.tsx";
import Footer from "@components/Element_page/footer.tsx";
import Body from "@components/Element_page/body_contact.tsx";
import StarBackground from '@components/Element_page/StarBackground';
import BackButton from '@components/BackButton/Back_Button';

import { useAuth } from '@components/context/AuthContext';

import type { HeaderType } from '@data/Header/HeaderType';

export default function Contact() {

  const { user } = useAuth();
  let type_header: HeaderType = "LANDING";

  if (user) { type_header = "WORLD" }


  return <>
    <StarBackground />
    <Header type={type_header} />
    <BackButton />
    <Body />
    <Footer />
  </>
}
