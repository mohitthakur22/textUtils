import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { I18nextProvider } from 'react-i18next';
import i18next from 'i18next';
import translation_hi from "./translations/hi.json"
import translation_en from "./translations/en.json"
import translation_ch from "./translations/ch.json"
import translation_mr from "./translations/mr.json"
import translation_fr from "./translations/fr.json"
import translation_es from "./translations/es.json"
import { initReactI18next } from "react-i18next";
import backend from "i18next-xhr-backend";



// const translation_en = React.lazy(() => import("./translations/en.json"))
// const translation_hi = React.lazy(() => import("./translations/hi.json"))
// const translation_ch = React.lazy(() => import("./translations/ch.json"))
// const translation_mr = React.lazy(() => import("./translations/mr.json"))
// const translation_fr = React.lazy(() => import("./translations/fr.json"))
// const translation_es = React.lazy(() => import("./translations/es.json"))



const root = ReactDOM.createRoot(document.getElementById('root'));

i18next.use(backend).use(initReactI18next).init({
  lng: 'en',
  resources: {
    en: {
      translation: translation_en
    },
    hi: {
      translation: translation_hi
    },
    ch: {
      translation: translation_ch
    },
    mr: {
      translation: translation_mr
    },
    fr: {
      translation: translation_fr
    },
    es: {
      translation: translation_es
    }
  },
  // react: {
  //   // Turn off the use of React Suspense
  //   useSuspense: false
  // }
});

root.render(
  <I18nextProvider i18n={i18next}>
    <Suspense fallback={<div>Loading...</div>}>
      <React.StrictMode>
        <App />
      </React.StrictMode>
    </Suspense>
  </I18nextProvider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
