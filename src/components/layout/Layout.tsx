import {Outlet} from 'react-router';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-white to-[#07666c] dark:from-black dark:to-gray-900">
            <Header/>
            <main className="flex-1">
                <Outlet/>
            </main>
            <Footer/>
        </div>
    );
}