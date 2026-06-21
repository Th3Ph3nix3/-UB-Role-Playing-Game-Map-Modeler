import StarBackground from '@components/Element_page/StarBackground';
import Body from '@components/Element_page/body_WorkInProgress';
import Header from '@components/Element_page/header';
import Footer from '@components/Element_page/footer';

const WorkInProgress = function () {
    return <>
        <StarBackground />
        <Header type={ "LOBBY" } />
        <Body />
        <Footer />
    </>
}

export default WorkInProgress;