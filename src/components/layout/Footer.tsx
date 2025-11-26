import {useTranslation} from 'react-i18next';

export default function Footer() {
    const {t} = useTranslation();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t mt-auto">
            <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
                <p>
                    &copy; {currentYear} {t('footer.copyright')} Made with ❤️ by David Gudović.
                </p>
            </div>
        </footer>
    );
}