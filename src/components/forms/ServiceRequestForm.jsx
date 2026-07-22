/**
 * Service request submission form used on the student/staff dashboard.
 * Handles client-side validation, category loading, and evidence
 * file upload alongside the request payload.
 */

import { useEffect, useState } from "react";
import { fetchCategories, submitServiceRequest } from "../../api/requestService";
import Alert from "../common/Alert";

const PRIORITIES = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];

export default function ServiceRequestForm({ onSubmitted }) {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    categoryId: "",
    priority: "MEDIUM",
  });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCategories()
      .then((data) => {
        setCategories(data);
        if (data.length > 0) {
          setForm((prev) => ({ ...prev, categoryId: data[0].id }));
        }
      })
      .catch(() => setError("Could not load request categories."));
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    if (form.title.trim().length < 5) return "Title must be at least 5 characters.";
    if (form.description.trim().length < 10) return "Description must be at least 10 characters.";
    if (form.location.trim().length < 2) return "Location is required.";
    if (!form.categoryId) return "Please select a category.";
    return "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const created = await submitServiceRequest(form, file);
      setSuccess(`Request #${created.id} submitted successfully.`);
      setForm({ title: "", description: "", location: "", categoryId: categories[0]?.id || "", priority: "MEDIUM" });
      setFile(null);
      if (onSubmitted) onSubmitted(created);
    } catch (err) {
      const detail = err.response?.data?.detail || "Could not submit request.";
      setError(typeof detail === "string" ? detail : "Validation failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="request-form" onSubmit={handleSubmit}>
      <h2>Submit a Service Request</h2>
      <Alert type="error" message={error} />
      <Alert type="success" message={success} />

      <label>
        Title
        <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Faulty electrical socket in Room 204" required />
      </label>

      <label>
        Description
        <textarea name="description" value={form.description} onChange={handleChange} rows={4} required />
      </label>

      <label>
        Location
        <input name="location" value={form.location} onChange={handleChange} placeholder="e.g. Hostel Block C, Room 12" required />
      </label>

      <label>
        Category
        <select name="categoryId" value={form.categoryId} onChange={handleChange} required>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Priority
        <select name="priority" value={form.priority} onChange={handleChange}>
          {PRIORITIES.map((priority) => (
            <option key={priority} value={priority}>
              {priority}
            </option>
          ))}
        </select>
      </label>

      <label>
        Evidence (photo or PDF, optional)
        <input type="file" accept=".jpg,.jpeg,.png,.pdf" onChange={(e) => setFile(e.target.files[0] || null)} />
      </label>

      <button type="submit" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Request"}
      </button>
    </form>
  );
}
