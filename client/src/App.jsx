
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

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Fetch applications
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

  // Delete application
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

  // Open form for editing
  const handleEdit = (application) => {
    setEditApplication(application);
    setShowForm(true);
  };

  // Open form for adding
  const handleAdd = () => {
    setEditApplication(null);
    setShowForm(true);
  };

  // Close form
  const handleCloseForm = () => {
    setShowForm(false);
    setEditApplication(null);
  };

  // Search and filter applications
  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      (app.company || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (app.role || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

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
        <p className="active">▦ Dashboard</p>
        <p>▤ Applications</p>
        <p onClick={handleAdd}>＋ Add Application</p>
        <p>▣ Interviews</p>
        <p>⚙ Settings</p>
      </aside>

      <main className="main">
        <header>
          <div>
            <h1>Dashboard</h1>
            <p>Track your career journey in one place.</p>
          </div>

          <button onClick={handleAdd}>
            + Add Application
          </button>
        </header>

        {/* Dashboard Statistics */}
        <section className="stats">
          <div className="stat-card">
            <p>Total Applications</p>
            <h2>{applications.length}</h2>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>
              {applications.filter(
                (a) => a.status === "Interview"
              ).length}
            </h2>
          </div>

          <div className="stat-card">
            <p>Offers</p>
            <h2>
              {applications.filter(
                (a) => a.status === "Offer"
              ).length}
            </h2>
          </div>

          <div className="stat-card">
            <p>Applied</p>
            <h2>
              {applications.filter(
                (a) => a.status === "Applied"
              ).length}
            </h2>
          </div>
        </section>

        {/* Applications Table */}
        <section className="applications">
          <h2>Recent Applications</h2>

          {/* Search and Filter */}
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
          ) : applications.length === 0 ? (
            <p>No applications found. Add your first application!</p>
          ) : filteredApplications.length === 0 ? (
            <p>No matching applications found.</p>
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
                        ? new Date(
                            app.appliedDate
                          ).toLocaleDateString("en-IN")
                        : "-"}
                    </td>

                    {/* Colourful Status Badge */}
                    <td>
                      <span
                        className={`status-badge ${
                          (app.status || "Applied").toLowerCase()
                        }`}
                      >
                        {app.status}
                      </span>
                    </td>

                    {/* Edit and Delete */}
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

      {/* Add and Edit Form */}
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
