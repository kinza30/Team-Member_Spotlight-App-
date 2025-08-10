import React, { useState, useEffect } from "react";
import SpotlightCard from "./SpotlightCard";
import "./App.css";
import image1 from "./assets/image.png";
import image2 from "./assets/girl.avif";
import image3 from "./assets/images.png";
import image4 from "./assets/girls.jpeg";
import image5 from "./assets/boy.png";
import image6 from "./assets/women.webp";
import image7 from "./assets/boys.jpeg";
function App() {
  const [teamMembers, setTeamMembers] = useState([
    {
      id: 1,
      name: "Ali Khan",
      role: "Frontend Developer",
      photo: image1,
      isHighlighted: false,
    },
    {
      id: 2,
      name: "Sara Ahmed",
      role: "UI/UX Designer",
      photo: image2,
      isHighlighted: false,
    },
    {
      id: 3,
      name: "Bilal Hussain",
      role: "Backend Developer",
      photo: image3,
      isHighlighted: false,
    },
    {
      id: 4,
      name: "Hamna Mubeen",
      role: "Full Stack Developer",
      photo: image4,
      isHighlighted: false,
    },
    {
      id: 5,
      name: "Talha Babar",
      role: "Junier Data Analyst",
      photo: image5,
      isHighlighted: false,
    },
    {
      id: 6,
      name: "Noor Falak",
      role: "QA Tester",
      photo: image6,
      isHighlighted: false,
    },
    {
      id: 7,
      name: "Sufyan Ali",
      role: "HR Manager",
      photo: image7,
      isHighlighted: false,
    },
  ]);

  const [theme, setTheme] = useState("light");
  const [searchTerm, setSearchTerm] = useState("");

  // Logging whenever highlight changes
  useEffect(() => {
    const highlightedMembers = teamMembers
      .filter((m) => m.isHighlighted)
      .map((m) => m.name);
    console.log("Highlighted Members:", highlightedMembers);
  }, [teamMembers]);

  const toggleHighlight = (id) => {
    setTeamMembers((prevMembers) =>
      prevMembers.map((member) =>
        member.id === id
          ? { ...member, isHighlighted: !member.isHighlighted }
          : member
      )
    );
  };

  const filteredMembers = teamMembers.filter(
    (member) =>
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`app ${theme}`}>
      <header>
        <h1>Team Member Spotlight</h1>
        <div className="controls">
          <input
            type="text"
            placeholder="Search by name or role"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            Switch to {theme === "light" ? "Dark" : "Light"} Mode
          </button>
        </div>
      </header>

      <div className="card-container">
        {filteredMembers.length > 0 ? (
          filteredMembers.map((member) => (
            <SpotlightCard
              key={member.id}
              name={member.name}
              role={member.role}
              photo={member.photo}
              isHighlighted={member.isHighlighted}
              onToggleHighlight={() => toggleHighlight(member.id)}
            />
          ))
        ) : (
          <p>No team members found.</p>
        )}
      </div>
    </div>
  );
}

export default App;
