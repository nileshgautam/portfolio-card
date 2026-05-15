// components/Bio.jsx

function Bio() {
    const bioText = "Passinate frontend developer have 3+ year of experience createtig beutifull fronted application, responceive.";
    const skills = ["React", "JavaScript", "CSS", "Node.js", "Git"];

    return (
        <div className="bio-section">
            <h3>About me</h3>
            <p className="bio-texx">{bioText}</p>
            <h3>Skills</h3>
            <div className="skills-container">
                {skills.map((skill, index) => {
                    return (
                        <span key={index} className="skill-tag">{skill}</span>
                    );
                })}
            </div>

        </div>

    );
}

export default Bio;