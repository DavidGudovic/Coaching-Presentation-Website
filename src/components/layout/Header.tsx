import {Link, useLocation} from 'react-router';
import {useTranslation} from 'react-i18next';

export default function Header() {
    const {t, i18n} = useTranslation();
    const location = useLocation();

    const navItems = [
        {path: '/', label: t('nav.home')},
        {path: '/about', label: t('nav.about')},
        {path: '/resources', label: t('nav.resources')},
        {path: '/programme', label: t('nav.programme')},
    ];

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'sr' : 'en';
        i18n.changeLanguage(newLang).then(r => console.log('Language changed', r));
    };

    return (
        <header className="border-b sticky top-0 bg-[#22292b] z-10">
            <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
                <button
                    onClick={toggleLanguage}
                    className="px-3 py-1 text-sm border rounded hover:bg-accent transition-colors"
                >
                    {i18n.language.toUpperCase()}
                </button>

                <div className="flex gap-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`transition-colors hover:text-primary ${
                                location.pathname === item.path
                                    ? 'text-foreground font-semibold'
                                    : 'text-muted-foreground'
                            }`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            </nav>
        </header>
    );
}