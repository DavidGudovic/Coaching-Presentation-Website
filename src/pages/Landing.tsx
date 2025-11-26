import {useTranslation} from 'react-i18next';

export default function Landing() {
    const {t} = useTranslation();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold mb-4">{t('landing.hero.title')}</h1>
            <p className="text-xl text-muted-foreground mb-8">{t('landing.hero.subtitle')}</p>
            <button
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                {t('landing.hero.cta')}
            </button>
        </div>
    );
}