import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/applications";

function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "Applied",
    appliedDate: new Date().toISOString().split("T")[0],
    notes: "",
  });

  const fetchApplications = async () => {
    try {
      const response = await axios.get(API);
      setApplications(response.data.data);
    } catch (error) {
      alert("Could not load applications. Check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const resetForm = () => {
    setForm({
      company: "",
      role: "",
      status: "Applied",
      appliedDate: new Date().toISOString().split("T")[0],
      notes: "",
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(`${API}/${editingId}`, form);
      } else {
        await axios.post(API, form);
      }

      resetForm();
      fetchApplications();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong.");
    }
  };

  const handleEdit = (application) => {
    setForm({
      company: application.company,
      role: application.role,
      status: application.status,
      appliedDate: application.appliedDate
        ? new Date(application.appliedDate).toISOString().split("T")[0]
        : "",
      notes: application.notes || "",
    });

    setEditingId(application._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    try {
      await axios.delete(`${API}/${id}`);
      fetchApplications();
    } catch (error) {
      alert("Could not delete application.");
    }
  };

  const counts = {
    total: applications.length,
    applied: applications.filter((a) => a.status === "Applied").length,
    interview: applications.filter((a) => a.status === "Interview").length,
    selected: applications.filter((a) => a.status === "Selected").length,
    rejected: applications.filter((a) => a.status === "Rejected").length,
  };

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.role.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || app.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">I</div>
          <span>InternTrack</span>
        </div>

        <p className="nav-heading">WORKSPACE</p>
        <div className="nav-item active">▦ &nbsp; Dashboard</div>
        <div className="nav-item">▤ &nbsp; Applications</div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">D</div>
          <div>
            <strong>My Workspace</strong>
            <p>Internship Tracker</p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Dashboard</p>
            <h1>Dashboard</h1>
          </div>

          <button
            className="primary-btn"
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
          >
            + Add Application
          </button>
        </header>

        <section className="welcome-section">
          <div>
            <h2>Welcome back!</h2>
            <p>Keep track of your internship journey in one place.</p>
          </div>
          <div className="welcome-icon">✦</div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <p>Total Applications</p>
            <h2>{counts.total}</h2>
            <span className="stat-icon purple">▤</span>
          </div>

          <div className="stat-card">
            <p>Applied</p>
            <h2>{counts.applied}</h2>
            <span className="stat-icon blue">↗</span>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>{counts.interview}</h2>
            <span className="stat-icon orange">◷</span>
          </div>

          <div className="stat-card">
            <p>Selected</p>
            <h2>{counts.selected}</h2>
            <span className="stat-icon green">✓</span>
          </div>
        </section>

        <section className="applications-section">
          <div className="section-header">
            <div>
              <h2>My Applications</h2>
              <p>Manage and monitor your internship applications.</p>
            </div>
          </div>

          <div className="toolbar">
            <input
              type="text"
              placeholder="Search company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {loading ? (
            <p className="empty-state">Loading applications...</p>
          ) : filteredApplications.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">▤</div>
              <h3>No applications found</h3>
              <p>Add your first internship application to get started.</p>
              <button
                className="primary-btn"
                onClick={() => setShowForm(true)}
              >
                + Add Application
              </button>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>COMPANY</th>
                    <th>ROLE</th>
                    <th>APPLIED DATE</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApplications.map((app) => (
                    <tr key={app._id}>
                      <td><strong>{app.company}</strong></td>
                      <td>{app.role}</td>
                      <td>
                        {new Date(app.appliedDate).toLocaleDateString()}
                      </td>
                      <td>
                        <span className={`status ${app.status.toLowerCase()}`}>
                          {app.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="action-btn"
                          onClick={() => handleEdit(app)}
                        >
                          Edit
                        </button>
                        <button
                          className="action-btn delete"
                          onClick={() => handleDelete(app._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer>InternTrack © 2026 · Built to organize your career journey.</footer>
      </main>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div>
                <h2>{editingId ? "Edit Application" : "Add Application"}</h2>
                <p>Enter your internship application details.</p>
              </div>
              <button className="close-btn" onClick={resetForm}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Company Name</label>
              <input
                required
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="e.g. Google"
              />

              <label>Job Role</label>
              <input
                required
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder="e.g. Software Developer Intern"
              />

              <label>Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option>Applied</option>
                <option>Interview</option>
                <option>Selected</option>
                <option>Rejected</option>
              </select>

              <label>Applied Date</label>
              <input
                type="date"
                value={form.appliedDate}
                onChange={(e) =>
                  setForm({ ...form, appliedDate: e.target.value })
                }
              />

              <label>Notes</label>
              <textarea
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Add any additional details..."
              />

              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={resetForm}>
                  Cancel
                </button>
                <button type="submit" className="primary-btn">
                  {editingId ? "Save Changes" : "Add Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;