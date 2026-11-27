import React from 'react';
import Header from './Header'
import Intro from './Intro';
import { BrowserRouter } from 'react-router-dom';
import ProjectHub from './ProjectHub';
import AboutMe from './AboutMe';
import EmailMe from './EmailMe';
import Cover from './Cover';
import Skills from './Skills';

export default function Home() {
    return (
        <>
            <Header />
            <Intro />
            <Cover id='about-me-section' />
            <Skills />
            <ProjectHub />
            <AboutMe />
            <EmailMe id='email-me-section' />
        </>
    );
}