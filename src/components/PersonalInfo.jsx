//  components/PersonalInfo.jsx

function PersonalInfo() {
    const name = "Nilesh Gautam";
    const role = "Frontend Developer";
    const location = "Noida, UP, India";
    const email = "nilesh.gautam@appaventurez.com";

    return (
        <div className="personal-info">
            <h2 className="name">{name}</h2>
            <p className="role">{role}</p>
            <p className="location">{location}</p>
            <p className="email">{email}</p>

        </div>

    );

}

export default PersonalInfo;