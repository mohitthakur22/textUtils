import React, { useState, useEffect, Suspense } from 'react';
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
// import LanguageDropdown from './languageDropdown';

const LanguageDropdown = React.lazy(() => import('./languageDropdown'))

export default function Navbar(props) {
    const { t, i18n } = useTranslation('translation');
    const [selectedLang, setSelectedLang] = useState(i18n.language);

    const changeLang = (langCode) => {
        setSelectedLang(langCode);
        i18n.changeLanguage(langCode)
    }

    useEffect(() => {
        const loadLanguageBundle = async () => {
            console.log('Before loading language bundle:', selectedLang);
            await import(`../translations/${selectedLang}.json`);
            console.log('After loading language bundle:', selectedLang);
        };
        loadLanguageBundle();
    }, [selectedLang]);

    return (
        <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
            <div className="container-fluid">
                <Link className="navbar-brand" to="/">{props.title}</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link" aria-current="page" to="/">{t("Home")}</Link>
                        </li>
                        <li className="nav-item" />
                        <Link className="nav-link" to="/about">{t("About")}</Link>
                    </ul>
                </div>
                <Suspense fallback={<h1>Loading...</h1>}>
                    <LanguageDropdown changeLang={changeLang} />
                </Suspense>
                <div className={`form-check form-switch text-${props.mode === 'light' ? 'dark' : 'light'}`}>
                    <input className="form-check-input" type="checkbox" onClick={props.handleDarkClick} id="flexSwitchCheckDefault" />
                    <label className="form-check-label" htmlFor="flexSwitchCheckDefault">{t('Enable Dark Mode')}</label>
                </div>
            </div>
        </nav>
    )
}

Navbar.propTypes = {
    title: PropTypes.string.isRequired,
    aboutText: PropTypes.string.isRequired
}

Navbar.defaultProps = {
    title: "Set title here",
    aboutText: "About"
}
