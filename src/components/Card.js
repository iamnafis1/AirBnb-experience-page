import React, { useState } from "react";
import style from "./Card.module.css";

export default function Card({ item }) {
    const [isExpanded, setIsExpanded] = useState(false);

    let badgeText;
    if (item.openSpots === 0) {
        badgeText = "SOLD OUT";
    } else if (item.location === "Online") {
        badgeText = "ONLINE";
    }

    const toggleDescription = () => {
        setIsExpanded(prev => !prev);
    };

    const shortDescription =
        item.description.length > 100
            ? item.description.slice(0, 100) + "..."
            : item.description;

    return (
        <div className={style.card}>
            {badgeText && <div className={style.badge}>{badgeText}</div>}
            
            <img
                src={`/images/${item.coverImg}`}
                alt={item.title}
                className={style.image}
            />

            <div className={style.stats}>
                <img src="/images/star.png" className={style.star} alt="star" />
                <span>{item.stats.rating}</span>
                <span className={style.grey}> ({item.stats.reviewCount}) • </span>
                <span className={style.grey}>{item.location}</span>
            </div>

            <p className={style.title}>{item.title}</p>

            <p className={style.description}>
                {isExpanded ? item.description : shortDescription}
                {item.description.length > 100 && (
                    <button
                        className={style.toggleBtn}
                        onClick={toggleDescription}
                    >
                        {isExpanded ? " Show Less ↑" : " Read More ↓"}
                    </button>
                )}
            </p>

            <p><strong>From ${item.price}</strong> / person</p>
        </div>
    );
}
