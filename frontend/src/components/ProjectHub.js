import React from 'react';

const style = {
    header: {
        color: 'white',
        backgroundColor: '#c71585',
        fontSize: '1.8rem',
        textAlign: 'center',
        padding: '1rem 0',
        marginBottom: '1.0rem',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center',
    },
    linkimage: {
        display: 'block',
        width: '100%',
        border: '4px solid #c71585',
        borderRadius: '8px',
        overflow: 'hidden',
    },
    project: {
        padding: '12px 4px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '8px',
    },
    eachproject: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        minHeight: '450px',
    },
    projecthub: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '30px',
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '2ex 15%',
    },
    description: {
        margin: 0,
        whiteSpace: 'pre-line',
    },
    keywords: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '6px',
        listStyle: 'none',
        margin: 0,
        padding: 0,
    },
    keyword: {
        border: '1px solid #c71585',
        borderRadius: '999px',
        padding: '2px 9px',
        fontSize: '0.8rem',
    },
};

const projectNames = [
    "Data Structures and Algorithms TA",
    "Multimedia Production",
    "Gold Leaf Project",
    "Tommie Barbell",
    "Vending Machine",
    "Artificial Life Simulation", 
    "Accessibility Test",
    "Important Calculator For Modern People", 
    "Genes and Geography",
    "Algorithms for DNA Sequencing"
];

const thumbnails = [
    `${process.env.PUBLIC_URL}/projectthumbnails/dsa-ta.jpg`,
    `${process.env.PUBLIC_URL}/projectthumbnails/media-production.jpg`,
    `${process.env.PUBLIC_URL}/projectthumbnails/gold-leaf-project.png`,
    `${process.env.PUBLIC_URL}/projectthumbnails/tommie-barbell.png`,
    `${process.env.PUBLIC_URL}/projectthumbnails/vendingmachine.png`,
    `${process.env.PUBLIC_URL}/projectthumbnails/alifesim.png`,
    `${process.env.PUBLIC_URL}/projectthumbnails/accessibility.png`,
    `${process.env.PUBLIC_URL}/projectthumbnails/javacalc.png`,
    `${process.env.PUBLIC_URL}/projectthumbnails/genegeo.png`,
    `${process.env.PUBLIC_URL}/projectthumbnails/algdnaseq.png`
];

const projectLinks = [
    null,
    null,
    'https://greenstep.pca.state.mn.us/page/gold-leaf-challenge',
    'https://stthomas.campuslabs.com/engage/organization/barbell',
    'https://github.com/dinhphucdat/Vending-Machine', 
    'https://github.com/dinhphucdat/Artificial-Life-Simulation', 
    'https://github.com/dinhphucdat/Accessibility-Test', 
    'https://github.com/dinhphucdat/Important-Calculator-For-Modern-People', 
    'https://github.com/dinhphucdat/Genes-and-Geography', 
    'https://github.com/dinhphucdat/Algorithms-for-DNA-sequencing'
];

const descriptions = [
    (
        <>
            <strong>SOAR: </strong>
            In the first week of being a TA for the Data Structures and Algorithms courses, I 
            was in charge of building an auto-grader for students’ programming assignments. 
            However, it was a problem because the JUnit package in Java only allows testing 
            one source file per entity, but my task required being able to test the same 
            entity in all students’ source files. I proposed and implemented a change 
            where every student would also receive an interface file that served as a 
            shared bridge between the auto-grader and students’ code. As a result, the 
            tests ran seamlessly, enabling me to finish grade reports within 1 hour per assignment.
        </>
    ),
    (
        <>
            <strong>SOAR: </strong>
            Being hired as a college sports media producer (at St. Thomas) requires fast-paced 
            communication and a deep understanding of specific technical terms. However, when I 
            first joined them as a college freshman, hearing the conversation via the Intercom box 
            was impossible due to my developing English proficiency and low-quality sound. I 
            decided to have a candid talk with my boss about this challenge and, as she suggested, 
            I studied her list of the most frequent media and sports terms and also watched a 
            handful of past sports games. Two weeks later, I got a chance to do replays, and 
            whenever I was on camera, I often responded to their playful conversations like a gnat.
            <br />
            <strong>Note: </strong> The figure is from one of my shifts where we got a chance to 
            produce a baseball live game at the U of M for the Summit League.
        </>
    ),
    (
        <>
            This is my group project in Computer Science Capstone where I contributed to the bulk of codebase 
            organization, along with part of the User-Interface implementation tasks
            <br />
            <strong>Failure story: </strong>
            I am particularly good at orchestrating system design for group software projects. However, 
            in my Capstone software team, I once poorly communicated the required JSON structures for the 
            individual community page to be able to render correctly, leading to other members writing functions 
            that broke the data pipeline. I learned an important lesson, and now I am focusing extensively 
            on meticulous documentation of every system decision that I and other members have made, 
            including required APIs for a functional application.
        </>
    ),
    (
        <>
            <strong>SOAR: </strong>
            I joined the Olympic-style weight-lifting club at St. Thomas last year, where I strictly 
            followed the practice program involving heavy weights and dense lifting sets. What made 
            it so challenging was that I did not have a good level of lean muscle mass and the 
            complexity of standard lifting techniques. I talked to my coach and went through the 
            techniques slowly, component by component, with her, and shifted my diet per her 
            recommendation. After one month, I was encouraged to compete professionally by my 
            coach and attained a high-muscle, low-fat body build that I am now so proud of every 
            time I take a picture of myself.
        </>
    ),
    (
        "This is a project where I abstracted a vending machine for my Object-Oriented Programming Course assignment. "+
        "It contains multiple classes, each for representing an item, an inventory storing multiple items, then "+
        "a money keeper to calculate prices and changes, and finally for simulating a physical vending machine."
    ),
    (
        "This is another project in my Object-Oriented Programming class, where I simulated evolutionary dynamics "+
        "using Java. Cooperators are generally good at supporting survivals and reproduction of other individuals "+
        "but bad at sustaining theirs. Defectors are good at only keeping defectors alive and able to reproduce. "+
        "Partial cooperators are the mix between the former two."
    ),
    (
        "This is an accessibility analysis project in my Object-Oriented Programming class, where I read in "+
        "raw analysis result and calculate percentages of each type of accessibility errors. This helps "+
        "with easier reporting of accessibility results, especially for non-experts in Human-Computer Interactions."
    ),
    (
        "This is my final group project in my Object-Oriented Programming class, where I and my buddies designed "+
        "and implemented a UI-supported health calculator that supports BMI, One Max Rep, Calories, and Pregnancy. "+
        "I, personally, contributed to designing the UI layouts and implemented the BMI calculator."
    ),
    (
        "This is my fun personal project as an entry to my Bioinformatics interest. This involved assistance by "+
        "my Biology lab professor. I downloaded genomic data of different individuals from diverse ethnic backgrounds "+
        "and tried to figure out how similar each one is to each other using Principle-Component Analysis. "+
        "Throughout this project, I learned a lot more about Bioinformatics as well as genomic and sequence analyses, "+
        "and also modern statistical methods."
    ),
    (
        "This is an online course I enrolled just for my Bioinformatics interest, following my first Bioinformatics "+
        "personal project. I learned a lot about DNA sequencing technology, as well as the trade-off between "+
        "reading accuracy and coverage. I also learned to do sequence alignments and some of the techniques employed "+
        "by modern Bioinformatics field."
    )
];

const keywords = [
    ["TA", "Data Structures", "Algorithms", "Java", "Interface", "Autograder", "Development", "Education"],
    ["Media Production", "College Sports", "Intercom", "Fast-pace communication"],
    ["Capstone", "Sustainability", "Gold Leaf", "Visualization", "Community-based work"],
    ["Barbell", "Tommie", 'Weight Lifting', "Olympics"],
    ["Object-Oriented", "Abstract"],
    ["Object-Oriented", "Simulation", "Evolution", "Dynamics"],
    ["Object-Oriented", "Accessibility Analysis"],
    ["Object-Oriented", "Final", "Health Calculator", "BMI", "One Max", "Calories", "Pregnancy", "GUI"],
    ["Bioinformatics", "Genomics", "PCA", "Ethnicity"],
    ["Algorithms", "Genomics", "DNA", "Sequence Analysis"]
]

function EachProject({name, thumbnail, link, description, keywords = []}) {
    return (
        <article className='projectthumbnail' style={style.eachproject}>
            <figure style={{margin: 0}}>
                <a href={link} style={style.linkimage} target='_blank' rel='noreferrer'>
                    <img src={thumbnail} alt={`${name} project`} style={style.image} />
                </a>
            </figure>
            <div style={style.project}>
                <a href={link} className='fancy-link' style={{fontSize: '12pt', fontWeight: '500'}} target='_blank' rel='noreferrer'>
                    {name}
                </a>
                {description && <p style={style.description}>{description}</p>}
                {keywords.length > 0 && (
                    <ul aria-label={`${name} keywords`} style={style.keywords}>
                        {keywords.map((keyword) => (
                            <li key={keyword} style={style.keyword}>{keyword}</li>
                        ))}
                    </ul>
                )}
            </div>
        </article>
    );
}

export default function ProjectHub() {
    return (
        <>
        <p style={style.header}>Experience and Projects</p>
        <div className='projecthub' style={style.projecthub}>
            {projectNames.map((projname, index) => 
                <EachProject 
                    key={projname}
                    name={projname}
                    thumbnail={thumbnails[index]}
                    description={descriptions[index]}
                    keywords={keywords[index]}
                    link={projectLinks[index]} />
            )}
        </div>
        </>
    );
}