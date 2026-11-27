import React from "react";
import { Link, useNavigate } from "react-router-dom";

const navigationLinks = [
    {
        name: "Resume",
        href: `${process.env.PUBLIC_URL}/resume/My_Refine_Resume_SWE.pdf`,
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/dat-dinh-688242317/",
    },
    {
        name: "GitHub",
        href: "https://github.com/dinhphucdat",
    },
];

const sectionLinks = [
    { name: "About Me", id: "about-me-section" },
    { name: "Contact", id: "email-me-section" },
];

const style = {
    links: {
        display: "flex",
        flexDirection: "row",
        gap: "1.5rem",
        alignItems: "center",
        flexWrap: "wrap",
    },
    link: {
        fontFamily: '"Open Sans", sans-serif',
        fontOpticalSizing: "auto",
        display: "flex",
        flexDirection: "row",
        fontWeight: 600,
        fontSize: "24pt",
        fontStyle: "normal",
        fontVariationSettings: '"wdth" 100',
        flexWrap: "wrap",
    },
    logo: {
        fontFamily: '"Open Sans", sans-serif',
        fontOpticalSizing: "auto",
        display: "flex",
        flexDirection: "row",
        fontWeight: 600,
        fontSize: "45pt",
        fontStyle: "normal",
        fontVariationSettings: '"wdth" 100',
    },
    nav: {
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "3ex 15ex",
        backgroundColor: "lightpink",
    },
};

function SectionLinks() {
    const navigate = useNavigate();

    function handleClick(event, sectionId) {
        event.preventDefault();
        navigate("/");

        setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }, 100);
    }

    return sectionLinks.map(({ name, id }) => (
        <a
            key={id}
            href="/"
            className="fancy-link"
            style={style.link}
            onClick={(event) => handleClick(event, id)}
        >
            {name}
        </a>
    ));
}

function HeaderLinks() {
    return (
        <div style={style.links}>
            {navigationLinks.map(({ name, href }) => (
                <a
                    key={name}
                    href={href}
                    className="fancy-link"
                    style={style.link}
                    target="_blank"
                    rel="noreferrer"
                >
                    {name}
                </a>
            ))}
            <SectionLinks />
        </div>
    );
}

export default function Header() {
    return (
        <nav style={style.nav} aria-label="Main navigation">
            <Link to="/" className="fancy-link" style={style.logo}>
                Dat Dinh
            </Link>
            <HeaderLinks />
        </nav>
    );
}
