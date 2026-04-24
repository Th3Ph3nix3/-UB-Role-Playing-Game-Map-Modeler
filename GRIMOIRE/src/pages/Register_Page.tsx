import '@styles/Body_Register.css';
import '@styles/Header.css';
import '@styles/Footer.css';

import Header from '@components/Element_page/header';
import StarBackground from '@components/Element_page/StarBackground';
import Body from '@components/Element_page/body_register';
import Footer from '@components/Element_page/footer';

function RegisterPage() {

  return (
    <>
      <StarBackground />
      <Header type={2}/>
      <Body/>
      <Footer/>
    </>
  );
};

export default RegisterPage;
