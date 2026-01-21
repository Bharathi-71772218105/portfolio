import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, Navigate } from "react-router-dom";

// =================== Portfolio Component ===================
function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    fetch("http://localhost:5000/api/projects").then(res => res.json()).then(setProjects).catch(console.error);
    fetch("http://localhost:5000/api/skills").then(res => res.json()).then(setSkills).catch(console.error);
    fetch("http://localhost:5000/api/contacts").then(res => res.json()).then(setContacts).catch(console.error);
    fetch("http://localhost:5000/api/feedback").then(res => res.json()).then(setFeedbacks).catch(console.error);
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const newFeedback = await res.json();
      setFeedbacks([...feedbacks, newFeedback]);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", background: "#fff", color: "#111" }}>
      {/* Navbar */}
      <nav style={{ position: "fixed", top: 0, width: "100%", background: "#111", padding: "15px 0", zIndex: 1000, boxShadow: "0 4px 8px rgba(0,0,0,0.4)" }}>
        <ul style={{ display: "flex", justifyContent: "center", gap: "40px", listStyle: "none", margin: 0, padding: 0, fontSize: "1.1rem", fontWeight: "500" }}>
          {["about", "skills", "projects", "feedback", "contact"].map((item) => (
            <li key={item}><a href={`#${item}`} style={{ color: "white", cursor: "pointer", transition: "0.3s" }}>{item.charAt(0).toUpperCase() + item.slice(1)}</a></li>
          ))}
        </ul>
      </nav>

      {/* Sections */}
      <section id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", paddingTop: "70px", background: "#fff" }}>
        <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", maxWidth: "1000px", width: "90%", gap: "40px" }}>
          <div style={{ flex: 1, textAlign: "left" }}>
            <h1 style={{ fontSize: "2.8rem", margin: "20px 0 10px", color: "#111" }}>Hi, I'm <span style={{ color: "#d4af37" }}>Bharathi</span></h1>
            <p style={{ maxWidth: "600px", fontSize: "1.2rem", lineHeight: "1.8", color: "#444" }}>
              A passionate <strong>Front-End Developer</strong> who loves crafting clean, modern, and responsive web applications. Focused on <strong>React</strong>, <strong>JavaScript</strong>, and <strong>UI/UX</strong>.
            </p>
          </div>
          <div style={{ flex: "0.8", textAlign: "right" }}>
            <img src="/profile.jpg" alt="Profile" style={{ width: "220px", height: "220px", borderRadius: "50%", objectFit: "cover", border: "5px solid #d4af37", boxShadow: "0 6px 12px rgba(0,0,0,0.3)" }} />
          </div>
        </div>
      </section>

      <section id="skills" style={{ minHeight: "100vh", padding: "80px 20px", background: "#111", textAlign: "center", color: "white" }}>
        <h2 style={{ fontSize: "2.5rem", marginBottom: "40px", color: "#d4af37" }}>Skills</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "25px", maxWidth: "900px", margin: "0 auto" }}>
          {skills.length > 0 ? skills.map(s => <div key={s._id} style={{ background: "#222", padding: "25px", borderRadius: "14px", boxShadow: "0 4px 10px rgba(102,97,82,0.3)", fontWeight: "500" }}>{s.name} ({s.level})</div>) : <p>No skills found.</p>}
        </div>
      </section>

      <section id="projects" style={{ minHeight: "100vh", padding: "80px 20px", background: "#f9f9f9", textAlign: "center", color: "#111" }}>
        <h2 style={{ fontSize: "2.5rem", marginBottom: "40px", color: "#d4af37" }}>Projects</h2>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          {projects.length > 0 ? projects.map(p => (
            <div key={p._id} style={{ background: "white", padding: "25px", borderRadius: "14px", marginBottom: "25px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", textAlign: "left" }}>
              <h3 style={{ color: "#111" }}>{p.title}</h3>
              <p><strong style={{ color: "#d4af37" }}>Description:</strong> {p.description}</p>
            </div>
          )) : <p>No projects found.</p>}
        </div>
      </section>

      <section id="feedback" style={{ minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#111", color: "white", padding: "40px 20px" }}>
        <div style={{ background: "white", padding: "40px", borderRadius: "14px", boxShadow: "0 6px 14px rgba(212,175,55,0.3)", maxWidth: "600px", width: "90%", marginBottom: "30px" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "20px", color: "#d4af37" }}>Feedback</h2>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc" }} />
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Your Email" required style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc" }} />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your Feedback" rows={5} required style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc" }} />
            <button type="submit" style={{ padding: "12px", borderRadius: "8px", border: "none", background: "#d4af37", color: "#111", fontWeight: "600", cursor: "pointer" }}>Submit Feedback</button>
          </form>
        </div>
        <div style={{ maxWidth: "700px", width: "100%" }}>
          <h3 style={{ color: "#d4af37", marginBottom: "20px" }}>All Feedback</h3>
          {feedbacks.length > 0 ? feedbacks.map(f => (
            <div key={f._id} style={{ background: "#222", padding: "15px", borderRadius: "10px", marginBottom: "15px", textAlign: "left" }}>
              <h4 style={{ margin: "0 0 5px", color: "#fff" }}>{f.name} ({f.email})</h4>
              <p style={{ margin: 0, color: "#ccc" }}>{f.message}</p>
            </div>
          )) : <p>No feedback yet.</p>}
        </div>
      </section>

      <section id="contact" style={{ minHeight: "80vh", padding: "80px 20px", background: "#000", textAlign: "center", color: "white" }}>
        <h2 style={{ fontSize: "2.5rem", marginBottom: "40px", color: "#d4af37" }}>Contact Me</h2>
        {contacts.length > 0 ? (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {contacts.map(c => <li key={c._id}>{c.name} - {c.email} - {c.message}</li>)}
          </ul>
        ) : <p>No messages yet.</p>}
      </section>

      <footer style={{ background: "#111", color: "#888", textAlign: "center", padding: "20px" }}>
        © {new Date().getFullYear()} Bharathi | Built with React
      </footer>
    </div>
  );
}

// =================== Signup Component ===================
function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "", role: "user" });
  const navigate = useNavigate();
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/auth/signup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const data = await res.json();
    alert(data.msg);
    if (res.ok) navigate("/login");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f5f5" }}>
      <div style={{ background: "white", padding: "50px", borderRadius: "12px", boxShadow: "0 6px 20px rgba(0,0,0,0.1)", width: "400px" }}>
        <h2 style={{ textAlign: "center", color: "#d4af37", marginBottom: "30px" }}>Signup</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <input name="username" placeholder="Username" onChange={handleChange} required style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc" }} />
          <input name="email" type="email" placeholder="Email" onChange={handleChange} required style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc" }} />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} required style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc" }} />
          <select name="role" value={form.role} onChange={handleChange} required style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc" }}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit" style={{ padding: "12px", borderRadius: "8px", border: "none", background: "#d4af37", color: "#111", fontWeight: "600", cursor: "pointer" }}>Signup</button>
        </form>
        <p style={{ textAlign: "center", marginTop: "15px" }}>Already have an account? <Link to="/login" style={{ color: "#d4af37" }}>Login</Link></p>
      </div>
    </div>
  );
}

// =================== Login Component ===================
function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      if (data.role === 'admin') {
        navigate("/admin-portfolio");
      } else {
        navigate("/user-portfolio");
      }
    } else alert(data.msg);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f5f5" }}>
      <div style={{ background: "white", padding: "50px", borderRadius: "12px", boxShadow: "0 6px 20px rgba(0,0,0,0.1)", width: "400px" }}>
        <h2 style={{ textAlign: "center", color: "#d4af37", marginBottom: "30px" }}>Login</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <input name="email" type="email" placeholder="Email" onChange={handleChange} required style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc" }} />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} required style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc" }} />
          <button type="submit" style={{ padding: "12px", borderRadius: "8px", border: "none", background: "#d4af37", color: "#111", fontWeight: "600", cursor: "pointer" }}>Login</button>
        </form>
        <p style={{ textAlign: "center", marginTop: "15px" }}>No account? <Link to="/signup" style={{ color: "#d4af37" }}>Signup</Link></p>
      </div>
    </div>
  );
}

// =================== User Portfolio (Read-only) ===================
function UserPortfolio() {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/projects").then(res => res.json()).then(setProjects).catch(console.error);
    fetch("http://localhost:5000/api/skills").then(res => res.json()).then(setSkills).catch(console.error);
    fetch("http://localhost:5000/api/contacts").then(res => res.json()).then(setContacts).catch(console.error);
    fetch("http://localhost:5000/api/feedback").then(res => res.json()).then(setFeedbacks).catch(console.error);
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const newFeedback = await res.json();
      setFeedbacks([...feedbacks, newFeedback]);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", background: "#fff", color: "#111" }}>
      {/* Navbar */}
      <nav style={{ position: "fixed", top: 0, width: "100%", background: "#111", padding: "15px 0", zIndex: 1000, boxShadow: "0 4px 8px rgba(0,0,0,0.4)", display: "flex", justifyContent: "space-between", alignItems: "center", paddingLeft: "50px", paddingRight: "50px" }}>
        <ul style={{ display: "flex", justifyContent: "center", gap: "40px", listStyle: "none", margin: 0, padding: 0, fontSize: "1.1rem", fontWeight: "500" }}>
          {["about", "skills", "projects", "feedback", "contact"].map((item) => (
            <li key={item}><a href={`#${item}`} style={{ color: "white", cursor: "pointer", transition: "0.3s" }}>{item.charAt(0).toUpperCase() + item.slice(1)}</a></li>
          ))}
        </ul>
        <button onClick={logout} style={{ padding: "8px 16px", borderRadius: "6px", border: "none", background: "#e74c3c", color: "#fff", cursor: "pointer" }}>Logout</button>
      </nav>

      {/* Sections */}
      <section id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", paddingTop: "70px", background: "#fff" }}>
        <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", maxWidth: "1000px", width: "90%", gap: "40px" }}>
          <div style={{ flex: 1, textAlign: "left" }}>
            <h1 style={{ fontSize: "2.8rem", margin: "20px 0 10px", color: "#111" }}>Hi, I'm <span style={{ color: "#d4af37" }}>Bharathi</span></h1>
            <p style={{ maxWidth: "600px", fontSize: "1.2rem", lineHeight: "1.8", color: "#444" }}>
              A passionate <strong>Front-End Developer</strong> who loves crafting clean, modern, and responsive web applications. Focused on <strong>React</strong>, <strong>JavaScript</strong>, and <strong>UI/UX</strong>.
            </p>
          </div>
          <div style={{ flex: "0.8", textAlign: "right" }}>
            <img src="/profile.jpg" alt="Profile" style={{ width: "220px", height: "220px", borderRadius: "50%", objectFit: "cover", border: "5px solid #d4af37", boxShadow: "0 6px 12px rgba(0,0,0,0.3)" }} />
          </div>
        </div>
      </section>

      <section id="skills" style={{ minHeight: "100vh", padding: "80px 20px", background: "#111", textAlign: "center", color: "white" }}>
        <h2 style={{ fontSize: "2.5rem", marginBottom: "40px", color: "#d4af37" }}>Skills</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "25px", maxWidth: "900px", margin: "0 auto" }}>
          {skills.length > 0 ? skills.map(s => <div key={s._id} style={{ background: "#222", padding: "25px", borderRadius: "14px", boxShadow: "0 4px 10px rgba(102,97,82,0.3)", fontWeight: "500" }}>{s.name} ({s.level})</div>) : <p>No skills found.</p>}
        </div>
      </section>

      <section id="projects" style={{ minHeight: "100vh", padding: "80px 20px", background: "#f9f9f9", textAlign: "center", color: "#111" }}>
        <h2 style={{ fontSize: "2.5rem", marginBottom: "40px", color: "#d4af37" }}>Projects</h2>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          {projects.length > 0 ? projects.map(p => (
            <div key={p._id} style={{ background: "white", padding: "25px", borderRadius: "14px", marginBottom: "25px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", textAlign: "left" }}>
              <h3 style={{ color: "#111" }}>{p.title}</h3>
              <p><strong style={{ color: "#d4af37" }}>Description:</strong> {p.description}</p>
            </div>
          )) : <p>No projects found.</p>}
        </div>
      </section>

      <section id="feedback" style={{ minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#111", color: "white", padding: "40px 20px" }}>
        <div style={{ background: "white", padding: "40px", borderRadius: "14px", boxShadow: "0 6px 14px rgba(212,175,55,0.3)", maxWidth: "600px", width: "90%", marginBottom: "30px" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "20px", color: "#d4af37" }}>Feedback</h2>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc" }} />
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Your Email" required style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc" }} />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your Feedback" rows={5} required style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc" }} />
            <button type="submit" style={{ padding: "12px", borderRadius: "8px", border: "none", background: "#d4af37", color: "#111", fontWeight: "600", cursor: "pointer" }}>Submit Feedback</button>
          </form>
        </div>
        <div style={{ maxWidth: "700px", width: "100%" }}>
          <h3 style={{ color: "#d4af37", marginBottom: "20px" }}>All Feedback</h3>
          {feedbacks.length > 0 ? feedbacks.map(f => (
            <div key={f._id} style={{ background: "#222", padding: "15px", borderRadius: "10px", marginBottom: "15px", textAlign: "left" }}>
              <h4 style={{ margin: "0 0 5px", color: "#fff" }}>{f.name} ({f.email})</h4>
              <p style={{ margin: 0, color: "#ccc" }}>{f.message}</p>
            </div>
          )) : <p>No feedback yet.</p>}
        </div>
      </section>

      <section id="contact" style={{ minHeight: "80vh", padding: "80px 20px", background: "#000", textAlign: "center", color: "white" }}>
        <h2 style={{ fontSize: "2.5rem", marginBottom: "40px", color: "#d4af37" }}>Contact Me</h2>
        {contacts.length > 0 ? (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {contacts.map(c => <li key={c._id}>{c.name} - {c.email} - {c.message}</li>)}
          </ul>
        ) : <p>No messages yet.</p>}
      </section>

      <footer style={{ background: "#111", color: "#888", textAlign: "center", padding: "20px" }}>
        © {new Date().getFullYear()} Bharathi | Built with React
      </footer>
    </div>
  );
}

// =================== Admin Portfolio ===================
function AdminPortfolio() {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [activeTab, setActiveTab] = useState('projects');
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    fetch("http://localhost:5000/api/projects").then(res => res.json()).then(setProjects).catch(console.error);
    fetch("http://localhost:5000/api/skills").then(res => res.json()).then(setSkills).catch(console.error);
    fetch("http://localhost:5000/api/contacts").then(res => res.json()).then(setContacts).catch(console.error);
    fetch("http://localhost:5000/api/feedback").then(res => res.json()).then(setFeedbacks).catch(console.error);
  };

  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    await fetch("http://localhost:5000/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    fetchData();
    e.target.reset();
  };

  const handleSkillSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    await fetch("http://localhost:5000/api/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    fetchData();
    e.target.reset();
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    await fetch("http://localhost:5000/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    fetchData();
    e.target.reset();
  };

  const handleDelete = async (type, id) => {
    await fetch(`http://localhost:5000/api/${type}/${id}`, { method: "DELETE" });
    fetchData();
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", background: "#f5f5f5", minHeight: "100vh" }}>
      <nav style={{ background: "#111", padding: "15px 30px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ color: "#d4af37", margin: 0 }}>Admin Portfolio</h2>
        <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
          <button 
            onClick={() => navigate("/user-portfolio")} 
            style={{ 
              padding: "8px 16px", 
              borderRadius: "6px", 
              border: "none", 
              background: "#d4af37", 
              color: "#111", 
              cursor: "pointer",
              fontWeight: "600"
            }}
          >
            View Portfolio
          </button>
          <button onClick={logout} style={{ padding: "8px 16px", borderRadius: "6px", border: "none", background: "#e74c3c", color: "#fff", cursor: "pointer" }}>Logout</button>
        </div>
      </nav>

      <div style={{ padding: "20px" }}>
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          {['projects', 'skills', 'contacts', 'feedback'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "10px 20px",
                borderRadius: "6px",
                border: "none",
                background: activeTab === tab ? "#d4af37" : "#ccc",
                color: activeTab === tab ? "#111" : "#fff",
                cursor: "pointer",
                fontWeight: "600"
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'projects' && (
          <div>
            <h3>Add Project</h3>
            <form onSubmit={handleProjectSubmit} style={{ background: "white", padding: "20px", borderRadius: "8px", marginBottom: "20px", display: "flex", gap: "10px" }}>
              <input name="title" placeholder="Title" required style={{ flex: 1, padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }} />
              <input name="description" placeholder="Description" required style={{ flex: 2, padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }} />
              <button type="submit" style={{ padding: "10px 20px", borderRadius: "4px", border: "none", background: "#d4af37", color: "#111", cursor: "pointer" }}>Add</button>
            </form>
            <div>
              {projects.map(p => (
                <div key={p._id} style={{ background: "white", padding: "15px", borderRadius: "8px", marginBottom: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h4>{p.title}</h4>
                    <p>{p.description}</p>
                  </div>
                  <button onClick={() => handleDelete('projects', p._id)} style={{ padding: "8px 12px", borderRadius: "4px", border: "none", background: "#e74c3c", color: "#fff", cursor: "pointer" }}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div>
            <h3>Add Skill</h3>
            <form onSubmit={handleSkillSubmit} style={{ background: "white", padding: "20px", borderRadius: "8px", marginBottom: "20px", display: "flex", gap: "10px" }}>
              <input name="name" placeholder="Skill Name" required style={{ flex: 1, padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }} />
              <input name="level" placeholder="Level" required style={{ flex: 1, padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }} />
              <button type="submit" style={{ padding: "10px 20px", borderRadius: "4px", border: "none", background: "#d4af37", color: "#111", cursor: "pointer" }}>Add</button>
            </form>
            <div>
              {skills.map(s => (
                <div key={s._id} style={{ background: "white", padding: "15px", borderRadius: "8px", marginBottom: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h4>{s.name}</h4>
                    <p>Level: {s.level}</p>
                  </div>
                  <button onClick={() => handleDelete('skills', s._id)} style={{ padding: "8px 12px", borderRadius: "4px", border: "none", background: "#e74c3c", color: "#fff", cursor: "pointer" }}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'contacts' && (
          <div>
            <h3>Add Contact</h3>
            <form onSubmit={handleContactSubmit} style={{ background: "white", padding: "20px", borderRadius: "8px", marginBottom: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <input name="name" placeholder="Name" required style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }} />
              <input name="email" type="email" placeholder="Email" required style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }} />
              <textarea name="message" placeholder="Message" required style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ccc", minHeight: "80px" }}></textarea>
              <button type="submit" style={{ padding: "10px 20px", borderRadius: "4px", border: "none", background: "#d4af37", color: "#111", cursor: "pointer" }}>Add Contact</button>
            </form>
            <h3>Existing Contacts</h3>
            {contacts.map(c => (
              <div key={c._id} style={{ background: "white", padding: "15px", borderRadius: "8px", marginBottom: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4>{c.name}</h4>
                  <p>Email: {c.email}</p>
                  <p>Message: {c.message}</p>
                </div>
                <button onClick={() => handleDelete('contacts', c._id)} style={{ padding: "8px 12px", borderRadius: "4px", border: "none", background: "#e74c3c", color: "#fff", cursor: "pointer" }}>Delete</button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'feedback' && (
          <div>
            <h3>Feedback Messages</h3>
            {feedbacks.map(f => (
              <div key={f._id} style={{ background: "white", padding: "15px", borderRadius: "8px", marginBottom: "10px" }}>
                <h4>{f.name}</h4>
                <p>Email: {f.email}</p>
                <p>Message: {f.message}</p>
                <button onClick={() => handleDelete('feedback', f._id)} style={{ padding: "8px 12px", borderRadius: "4px", border: "none", background: "#e74c3c", color: "#fff", cursor: "pointer" }}>Delete</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// =================== Dashboard ===================
function Dashboard() {
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f5f5" }}>
      <div style={{ background: "white", padding: "50px", borderRadius: "12px", boxShadow: "0 6px 20px rgba(0,0,0,0.1)", width: "400px", textAlign: "center" }}>
        <h2 style={{ color: "#d4af37", marginBottom: "30px" }}>Dashboard</h2>
        <button onClick={() => navigate("/portfolio")} style={{ padding: "12px 20px", marginBottom: "15px", borderRadius: "8px", border: "none", background: "#d4af37", color: "#111", fontWeight: "600", cursor: "pointer" }}>Enter Portfolio</button>
        <button onClick={logout} style={{ padding: "12px 20px", borderRadius: "8px", border: "none", background: "#e74c3c", color: "#fff", fontWeight: "600", cursor: "pointer" }}>Logout</button>
      </div>
    </div>
  );
}

// =================== Protected Route ===================
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

// =================== Main App ===================
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin-portfolio" element={
          <ProtectedRoute>
            <AdminPortfolio />
          </ProtectedRoute>
        } />
        <Route path="/user-portfolio" element={
          <ProtectedRoute>
            <UserPortfolio />
          </ProtectedRoute>
        } />
        <Route path="/portfolio" element={
          <ProtectedRoute>
            <Portfolio />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
