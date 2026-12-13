
import { useEffect, useState } from "react";
import API from "./api";
import ApplicationForm from "./components/ApplicationForm";
import "./App.css";

function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editApplication, setEditApplication] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [activePage, setActivePage] = useState("Dashboard");

  const fetchApplications = async () => {
    try {
      const response = await API.get("/applications");
      setApplications(response.data);
      setError("");
    } catch (err) {
      setError("Unable to load applications. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/applications/${id}`);
      await fetchApplications();
      alert("Application deleted successfully!");
    } catch (err) {
      alert("Unable to delete application.");
    }
  };

  const handleEdit = (application) => {
    setEditApplication(application);
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditApplication(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditApplication(null);
  };

  const filteredApplications = applications.filter((app) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (app.company || "").toLowerCase().includes(search) ||
      (app.role || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>CareerOpsDesk</h2>

        <p className="menu-title">WORKSPACE</p>

        <button
          className={activePage === "Dashboard" ? "active" : ""}
          onClick={() => setActivePage("Dashboard")}
        >
          ▦ Dashboard
        </button>

        <button
          className={activePage === "Applications" ? "active" : ""}
          onClick={() => setActivePage("Applications")}
        >
          ▤ Applications
        </button>

        <button onClick={handleAdd}>
          ＋ Add Application
        </button>
      </aside>

      <main className="main">
        <header>
          <div>
            <h1>{activePage}</h1>
            <p>
              {activePage === "Dashboard"
                ? "Track your career journey in one place."
                : "View and manage all your job applications."}
            </p>
          </div>

          <button onClick={handleAdd}>+ Add Application</button>
        </header>

        {activePage === "Dashboard" && (
          <section className="stats">
            <div className="stat-card">
              <p>Total Applications</p>
              <h2>{applications.length}</h2>
            </div>

            <div className="stat-card">
              <p>Interviews</p>
              <h2>
                {applications.filter(a => a.status === "Interview").length}
              </h2>
            </div>

            <div className="stat-card">
              <p>Offers</p>
              <h2>
                {applications.filter(a => a.status === "Offer").length}
              </h2>
            </div>

            <div className="stat-card">
              <p>Applied</p>
              <h2>
                {applications.filter(a => a.status === "Applied").length}
              </h2>
            </div>
          </section>
        )}

        <section className="applications">
          <h2>
            {activePage === "Dashboard"
              ? "Recent Applications"
              : "All Applications"}
          </h2>

          <div className="search-filter">
            <input
              type="text"
              placeholder="Search by company or job role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Assessment">Assessment</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {loading ? (
            <p>Loading applications...</p>
          ) : error ? (
            <p>{error}</p>
          ) : filteredApplications.length === 0 ? (
            <p>No applications found. Add your first application!</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Role</th>
                  <th>Location</th>
                  <th>Salary</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.map((app) => (
                  <tr key={app._id}>
                    <td>{app.company}</td>
                    <td>{app.role}</td>
                    <td>{app.location || "-"}</td>
                    <td>{app.salary || "-"}</td>
                    <td>
                      {app.appliedDate
                        ? new Date(app.appliedDate).toLocaleDateString("en-IN")
                        : "-"}
                    </td>
                    <td>
                      <span
                        className={`status-badge ${(app.status || "Applied").toLowerCase()}`}
                      >
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(app)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(app._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>

      {showForm && (
        <ApplicationForm
          onClose={handleCloseForm}
          onApplicationAdded={fetchApplications}
          editApplication={editApplication}
        />
      )}
    </div>
  );
}

export default App;
