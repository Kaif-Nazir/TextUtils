import React from 'react';
// import { Link } from 'react-router-dom';

export default function Navbar({ title = "Set title here", home = "Home text here", about = "About text here", mode = "light", toggleMode }) {
    
    let selectTheme = (event) => {
        toggleMode(event.target.value);
    }
    
    return (
        <>
            <nav className={`navbar navbar-expand-lg navbar-${mode === 'dark' ? 'dark' : 'light'} bg-${mode === 'dark' ? 'dark' : 'light'}`}>
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">{title}</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="/">{home}</a>
                            </li>
                            {/* <li className="nav-item">
                                <a className="nav-link" href="/about">{about}</a>
                            </li> */}
                        </ul>
                        <form className="d-flex" role="search" >
                            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                            <button className="btn btn-outline-primary" type="submit">Search</button>
                        </form>
                    </div>
                    {/* <div className={`form-check form-switch mx-3 text-${mode === 'light' ? 'dark' : 'light'}`}>
                        <input className="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" onClick={toggleMode}/>
                            <label className="form-check-label" htmlFor="switchCheckDefault">{mode === 'light' ? 'Dark Mode' : 'Light Mode'}</label>
                    </div> */}
                    <div className={`form-check form-switch mx-3 text-${mode === 'light' ? 'dark' : 'light'}`}>
                        <select className="form-select" value={mode} onChange={selectTheme}>
                            <option value="light">Light</option>
                            <option value="dark">Dark</option>
                            <option value="blue">Blue</option>
                            <option value="green">Green</option>
                        </select>
                    </div>
                </div>
            </nav>
        </>
    );
}
