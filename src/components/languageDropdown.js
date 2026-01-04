import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLanguage } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'


function LanguageDropdown({ changeLang }) {
    return (
        <div>
            <div className="dropdown mx-3">
                <button className={`btn btn-light dropdown-toggle`} type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                    <FontAwesomeIcon icon={faLanguage} />
                </button>
                <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                    <li><Link className="dropdown-item" onClick={() => { changeLang("en") }} href="/">English</Link></li>
                    <li><Link className="dropdown-item" onClick={() => { changeLang("hi") }} href="/">हिंदी</Link></li>
                    <li><Link className="dropdown-item" onClick={() => { changeLang("mr") }} href="/">मराठी</Link></li>
                    <li><Link className="dropdown-item" onClick={() => { changeLang("ch") }} href="/">中国人</Link></li>
                    <li><Link className="dropdown-item" onClick={() => { changeLang("fr") }} href="/">Français</Link></li>
                    <li><Link className="dropdown-item" onClick={() => { changeLang("es") }} href="/">Español</Link></li>
                </ul>
            </div>
        </div>
    )
}

export default LanguageDropdown