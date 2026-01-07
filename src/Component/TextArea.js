import { useState } from "react";

export default function TextArea({ mode }) {
    const [text, setText] = useState("");

    const styleLight = {
        backgroundColor: "white",
        color: "black",
    };

    const styleDark = {
        backgroundColor: "#343a40",
        color: "white",
    };

    const styleBlue = {
        backgroundColor: "rgba(89, 156, 255, 0.17)",
        color: "white",
    };

    const styleGreen = {
        backgroundColor: "rgba(46, 255, 110, 0.17)",
        color: "white",
    };

    const themeChange = () => {
        if (mode === "light") return styleLight;
        if (mode === "dark") return styleDark;
        if (mode === "blue") return styleBlue;
        if (mode === "green") return styleGreen;
        return styleLight;
    };

    const convertToUpperCase = () => setText(text.toUpperCase());
    const convertToLowerCase = () => setText(text.toLowerCase());
    const clearText = () => setText("");
    const handleOnChange = (e) => setText(e.target.value);

    return (
        <div className="container my-3">
            <div className="mb-3" style={themeChange()}>
                <h2>Enter The Text To Analyze Below</h2>

                <textarea
                    className="form-control"
                    rows="8"
                    value={text}
                    onChange={handleOnChange}
                    style={themeChange()}
                />

                <div className="d-flex gap-2 mt-2">
                    <button className="btn btn-primary" onClick={convertToUpperCase}>
                        Convert To UpperCase
                    </button>

                    <button className="btn btn-primary" onClick={convertToLowerCase}>
                        Convert To LowerCase
                    </button>

                    <button className="btn btn-outline-danger ms-auto" onClick={clearText}>
                        Clear Text
                    </button>
                </div>

                <div className="container my-3">
                    <h2>Your Text Summary</h2>
                    <p>
                        {text.trim() ? text.trim().split(/\s+/).length : 0} Words and{" "}
                        {text.length} Characters
                    </p>
                </div>
            </div>
        </div>
    );
}
