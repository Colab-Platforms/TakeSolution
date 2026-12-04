import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import TakeHeader from '../Components/Take/TakeHeader';
import TakeFooter from '../Components/Take/TakeFooter';
import BackToTop from '../Components/Take/BackToTop';
import { markLeftHome } from '../Components/Take/scrollToSection';

const Main = () => {
    const { pathname } = useLocation();
    // remember that the visitor opened another page (Investors, Contact...): coming back to the
    // home page then opens on the video hero instead of the "What If" intro (a refresh starts over)
    useEffect(() => { if (pathname !== '/') markLeftHome(); }, [pathname]);
    // opening another page (Careers, Investors, Contact...) starts at its top, so its hero rises into view;
    // links to a section (#news, #disclosure...) are left to scroll to that section
    useEffect(() => {
        if (!window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
    }, [pathname]);
    return (
        <div className='main-page-area'>
            <TakeHeader />
            <Outlet></Outlet>
            <TakeFooter />
            <BackToTop />
        </div>
    );
};

export default Main;
