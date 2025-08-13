import React from "react";
import style from "./Navbar.module.css";

export default function Navbar(){
    return(
        <nav>
            <img className={style.logo} src="/images/airbnb-logo.svg"/>
        </nav>
    );
}