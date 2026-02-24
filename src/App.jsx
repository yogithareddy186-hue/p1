import React, { useState } from "react";
import { FaMoon, FaSun, FaCode, FaPalette, FaDatabase, FaBookOpen, FaLightbulb, FaGlobe } from "react-icons/fa";
import "./App.css";

const knowledgeData = [
  {
    id: 1,
    title: "React Basics",
    description: "Learn the fundamentals of React.",
    details: [
      { icon: <FaCode />, heading: "JSX & Components", content: "⚛ JSX allows HTML-like code inside JS. Components are reusable UI building blocks." },
      { icon: <FaLightbulb />, heading: "Props & State", content: "💡 Props pass data to components. State manages dynamic data inside components." },
      { icon: <FaBookOpen />, heading: "Lifecycle & Hooks", content: "🔄 Hooks allow controlling component behavior. Key ones: useState, useEffect, useContext." }
    ]
  },
  {
    id: 2,
    title: "Accessibility Tips",
    description: "Make your web apps accessible for everyone.",
    details: [
      { icon: <FaGlobe />, heading: "Semantic HTML", content: "🌐 Use proper HTML elements like header, main, nav for accessibility." },
      { icon: <FaLightbulb />, heading: "ARIA & Keyboard", content: "📝 Use ARIA roles and labels. Ensure keyboard navigation works (tabindex)." },
      { icon: <FaBookOpen />, heading: "Color & Screen Reader", content: "🎨 Ensure sufficient contrast and screen reader compatibility." }
    ]
  },
  {
    id: 3,
    title: "CSS Grid Guide",
    description: "Master layout with CSS Grid.",
    details: [
      { icon: <FaPalette />, heading: "Grid Layout", content: "📐 CSS Grid creates 2D layouts. Define rows, columns, and gaps." },
      { icon: <FaLightbulb />, heading: "Responsive Design", content: "⚡ Use auto-fit and auto-fill for responsive grids." },
      { icon: <FaBookOpen />, heading: "Nested Grids", content: "📖 Nest grids inside grids for complex layouts." }
    ]
  },
  {
    id: 4,
    title: "JavaScript ES6",
    description: "Modern JS features explained.",
    details: [
      { icon: <FaCode />, heading: "Variables & Functions", content: "🆕 Use let/const and arrow functions for cleaner syntax." },
      { icon: <FaBookOpen />, heading: "Modules & Destructuring", content: "📦 ES6 modules help organize code. Destructuring makes extraction easy." },
      { icon: <FaLightbulb />, heading: "Async Programming", content: "⚡ Promises & async/await simplify handling asynchronous code." }
    ]
  },
  {
    id: 5,
    title: "Node.js Backend",
    description: "Build scalable backend with Node.js.",
    details: [
      { icon: <FaDatabase />, heading: "Server & Routing", content: "🖥 Use Express.js for routing and middleware." },
      { icon: <FaBookOpen />, heading: "Database Connection", content: "💾 Connect to MongoDB or SQL databases for persistent data." },
      { icon: <FaLightbulb />, heading: "Async & APIs", content: "⚡ Handle async code with callbacks or promises. Build REST APIs for frontends." }
    ]
  },
  {
    id: 6,
    title: "UI/UX Design",
    description: "Create user-friendly interfaces.",
    details: [
      { icon: <FaPalette />, heading: "Visual Design", content: "🎨 Use color, typography, and hierarchy to guide users." },
      { icon: <FaLightbulb />, heading: "Navigation & Feedback", content: "📝 Ensure navigation is intuitive and interactions give feedback." },
      { icon: <FaBookOpen />, heading: "Testing & Prototyping", content: "🛠 Build prototypes and test with users to refine UI/UX." }
    ]
  },
];

function App() {
  const [page, setPage] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);
  const [expandedSections, setExpandedSections] = useState({}); // track which sections are expanded

  const filteredData = knowledgeData.filter(item =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openDetails = (card) => {
    setSelectedCard(card);
    setPage("details");
    setExpandedSections({}); // reset expanded sections
  };

  const toggleSection = (index) => {
    setExpandedSections(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header className="app-header">
        <h1>Accessible Knowledge Portal</h1>
        <div className="header-controls">
          {page === "dashboard" && (
            <input
              type="text"
              placeholder="Search knowledge..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="search-bar"
            />
          )}
          <button className="mode-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
        {page !== "details" && (
          <div className="nav-buttons">
            <button onClick={() => setPage("dashboard")}>Dashboard</button>
            <button onClick={() => setPage("article")}>Articles</button>
            <button onClick={() => setPage("about")}>About</button>
          </div>
        )}
        {page === "details" && (
          <div className="nav-buttons">
            <button onClick={() => setPage("dashboard")}>⬅ Back to Dashboard</button>
          </div>
        )}
      </header>

      <main className="main-content">
        {page === "dashboard" && (
          <div className="knowledge-grid">
            {filteredData.length > 0 ? (
              filteredData.map(item => (
                <div key={item.id} className="knowledge-card">
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                  <button onClick={() => openDetails(item)}>Read More 📖</button>
                </div>
              ))
            ) : (
              <p className="no-results">No knowledge found.</p>
            )}
          </div>
        )}

        {page === "details" && selectedCard && (
          <div className="page">
            <h2>{selectedCard.title} 📖</h2>
            {selectedCard.details.map((section, idx) => (
              <div key={idx} className="detail-section">
                <div className="section-header" onClick={() => toggleSection(idx)}>
                  <span className="icon">{section.icon}</span>
                  <span className="heading">{section.heading}</span>
                  <span className="toggle">{expandedSections[idx] ? "▼" : "▶"}</span>
                </div>
                {expandedSections[idx] && (
                  <div className="section-content">{section.content}</div>
                )}
              </div>
            ))}
          </div>
        )}

        {page === "article" && (
          <div className="page">
            <h2>Articles Page 📚</h2>
            <p>Here you can add all articles or detailed guides for users.</p>
          </div>
        )}

        {page === "about" && (
          <div className="page">
            <h2>About ℹ️</h2>
            <p>This portal is built for accessible knowledge management with React, designed to be modern, interactive, and user-friendly.</p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>© 2026 Accessible Knowledge Portal</p>
      </footer>
    </div>
  );
}

export default App;