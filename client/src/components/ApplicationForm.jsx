
import { useState } from "react";
import API from "../api";

function ApplicationForm({ onClose, onApplicationAdded, editApplication }) {
  const [formData, setFormData] = useState({
    company: editApplication?.company || "",
    role: editApplication?.role || "",
    location: editApplication?.location || "",
    salary: editApplication?.salary || "",
    appliedDate: editApplication?.appliedDate
      ? editApplication.appliedDate.split("T")[0]
      : new Date().toISOString().split("T")[0],
    jobLink: editApplication?.jobLink || "",
    status: editApplication?.status || "Applied",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (editApplication) {
        await API.put(
          `/applications/${editApplication._id}`,
          formData
        );
      } else {
        await API.post("/applications", formData);
      }

      await onApplicationAdded();
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save application."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-overlay">
      <div className="form-container">
        <h2>{editApplication ? "Edit Application" : "Add New Application"}</h2>

        {error && <p className="form-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>Company Name *</label>
          <input
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="e.g. Amazon"
            required
          />

          <label>Job Role *</label>
          <input
            name="role"
            value={formData.role}
            onChange={handleChange}
            placeholder="e.g. Software Developer"
            required
          />

          <label>Location</label>
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Hyderabad"
          />

          <label>Salary</label>
          <input
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="e.g. 4 LPA"
          />

          <label>Applied Date</label>
          <input
            type="date"
            name="appliedDate"
            value={formData.appliedDate}
            onChange={handleChange}
          />

          <label>Job Link</label>
          <input
            type="url"
            name="jobLink"
            value={formData.jobLink}
            onChange={handleChange}
            placeholder="https://..."
          />

          <label>Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option>Applied</option>
            <option>Assessment</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
          </select>

          <div className="form-buttons">
            <button type="submit" disabled={loading}>
              {loading
                ? "Saving..."
                : editApplication
                  ? "Update Application"
                  : "Save Application"}
            </button>

            <button type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ApplicationForm;
