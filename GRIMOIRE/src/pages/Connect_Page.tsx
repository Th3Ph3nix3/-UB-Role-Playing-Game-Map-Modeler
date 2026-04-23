import '@styles/Body_Connect.css';
import '@styles/Header.css';
import '@styles/Footer.css';

import Header from '@components/Element_page/header';
import Body from '@components/Element_page/body_connect';
import Footer from '@components/Element_page/footer';

function ConnectPage() {

  return (
    <>
      <Header type={2}/>
      <Body/>
      <Footer/>
    </>
  );
};

export default ConnectPage;
