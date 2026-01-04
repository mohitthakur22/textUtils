import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';



export default function TextForm(props) {

    const { t } = useTranslation("translation")

    const handleOnChange = (event) => {
        console.log("On change")
        setText(event.target.value);
        console.log(setText)
    }

    const handleUpClick = () => {
        console.log("Uppercase was clicked")
        let newText = text.toUpperCase();
        setText(newText)
        props.showAlert("Converted to uppercase !", "success")
    }

    const handleLoClick = () => {
        console.log("Lowercase was clicked")
        let newText = text.toLowerCase();
        setText(newText)
        props.showAlert("Converted to lowercase !", "success")
    }

    const handleClearClick = () => {
        console.log("Clear text was clicked")
        let newText = ("")
        setText(newText)
        props.showAlert("Text was cleared !", "success")
    }

    const handleSentenceClick = () => {
        console.log("Sentence case was clicked")
        let newText = text.split(/\n/).map((line) => line.split(". ").map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(". ")).join("\n");
        setText(newText)
        props.showAlert("Converted to sentence case !", "success")
    }

    const handleCapitalClick = () => {
        console.log("Capital case was clicked");
        let newText = text.split(/\n/).map((line) => line.split(/\s+/).map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(" ")).join("\n");
        setText(newText);
        props.showAlert("Converted to capital case!", "success");
    };

    const handleRemoveSpaceClick = () => {
        console.log("Remove extra spaces was clicked")
        let newText = text.split(/[ ]+/).join(" ");
        setText(newText)
        props.showAlert("Extra spaces was removed !", "success")
    }


    const handleCopyClick = () => {
        console.log("Copy text was clicked")
        navigator.clipboard.writeText(text)
        props.showAlert("Copied to clipboard!", "success")
    }

    const handleCutClick = () => {
        console.log("Cut text was clicked")
        let text = document.getElementById("myBox");
        navigator.clipboard.writeText(text.value);
        setText("")
        props.showAlert("Text was cut off !", "success");
    }

    const handleBoldClick = () => {

        if (bold === "normal") {
            setBold("bold")
            document.getElementById("myBox").style.fontWeight = "700"
        }
        else {
            setBold("normal")
            document.getElementById("myBox").style.fontWeight = "400"
        }
    }

    const [text, setText] = useState("");
    const [bold, setBold] = useState("normal")
    return (
        <>
            <div className='container my-3' style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
                <h1>{props.heading}</h1>
                <div className='mb-3'>
                    <textarea className='form-control' value={text} style={{ backgroundColor: props.mode === 'dark' ? 'rgb(52 53 65)' : 'white', color: props.mode === 'dark' ? 'white' : 'black' }} onChange={handleOnChange} id="myBox" rows="8"></textarea>
                </div>
                <input disabled={text.length === 0} onClick={handleBoldClick} type="checkbox" className="btn-check" id="btn-check" autoComplete="off" />
                <label className="btn btn-primary mx-2 my-2" htmlFor="btn-check"><b>{t("B")}</b></label>
                <button disabled={text.length === 0} className="btn btn-primary mx-2 my-2" onClick={handleUpClick}>{t("Convert to upperCase")}</button>
                <button disabled={text.length === 0} className="btn btn-primary mx-2 my-2" onClick={handleLoClick}>{t("Convert to lowercase")}</button>
                <button disabled={text.length === 0} className="btn btn-primary mx-2 my-2" onClick={handleClearClick}>{t("Clear the text")}</button>
                <button disabled={text.length === 0} className="btn btn-primary mx-2 my-2" onClick={handleSentenceClick}>{t("Sentence case")}</button>
                <button disabled={text.length === 0} className="btn btn-primary mx-2 my-2" onClick={handleCapitalClick}>{t("Capital case")}</button>
                <button disabled={text.length === 0} className="btn btn-primary mx-2 my-2" onClick={handleRemoveSpaceClick}>Remove Extra Spaces</button>
                <button disabled={text.length === 0} className="btn btn-primary mx-2 my-2" onClick={handleCopyClick}>Copy Text</button>
                <button disabled={text.length === 0} className="btn btn-primary mx-2 my-2" onClick={handleCutClick}>Cut Text</button>
            </div>
            <div className="container my-3" style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
                <h2>{t("Your text summary")}</h2>
                <p>{text.split(/\s+/).filter((element) => { return element.length !== 0 }).length} words and {text.length} characters</p>
                <p>{0.008 * text.split(/\s+/).filter((element) => { return element.length !== 0 }).length} Minutes to read</p>
                <h3>Preview</h3>
                <p>{text.length > 0 ? text : "Nothing to preview !"}</p>
            </div>
        </>
    )
}
