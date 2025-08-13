import React from "react";
import style from "./Hero.module.css";

export default function Hero(){
    return(
        <section className={style.hero}>
            <img className={style.heroImg}  src="/images/hero-img.png" />
            <h1 className={style.header}>Online Experiences</h1>
            <p className={style.text}>Join unique interactive activities led by one-of-a-kind hosts—all without leaving home.
            </p>
        </section>
    );
}