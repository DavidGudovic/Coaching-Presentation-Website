import {useTranslation} from 'react-i18next';

export default function FreeResources() {
    const {t} = useTranslation();

    return (
        <div className="min-h-screen p-8 flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold mb-4">{t('resources.title')}</h1>
            <p className="text-lg text-muted-foreground">{t('resources.description')}</p>
        </div>
    );
}