import '@styles/Header.css';
import '@styles/Footer.css';
import '@styles/Body_Register.css';

import Header from '@components/Element_page/header';
import Body from '@components/Element_page/body_register-no';
import Footer from '@components/Element_page/footer';

function RegisterPage() {

    return (
        <>
            <Header />
            <Body />
            <Footer />
        </>
    );
};

export default RegisterPage;