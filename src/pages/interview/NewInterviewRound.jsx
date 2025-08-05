import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BreadcrumbComponent from "../../layout/BreadcrumbComponent";

const NewInterviewRound = () => {
  const navigate = useNavigate();

  const breadcrumbItems = [
    { label: "Home", path: "/" },
    { label: "Interview", path: "/interview" },
    { label: "New Interview Round" },
  ];

  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  const [skills, setSkills] = useState([{ id: 1, skill: "", description: "" }]);

  const addRow = () => {
    const newId = skills.length ? skills[skills.length - 1].id + 1 : 1;
    setSkills([...skills, { id: newId, skill: "", description: "" }]);
  };

  const updateField = (id, field, value) => {
    setSkills((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const handleRemoveRow = (id) => {
    setSkills((prev) => prev.filter((row) => row.id !== id));
  };

  const handleRemoveAll = () => {
    setSkills([]);
  };

  return (
    <div className="container mt-3">
      <BreadcrumbComponent items={breadcrumbItems} />

      <div className="d-flex justify-content-center align-items-center">
        <h5 className="fw-bold text-center">New Interview Round</h5>
      </div>

      <div className="border rounded p-4 position-relative">
        <div className="d-flex justify-content-end mb-2">
          <span
            className="d-flex align-items-center justify-content-center bg-white rounded-circle"
            style={{
              cursor: "pointer",
              width: 24,
              height: 24,
              boxShadow: "0 0 0 1px rgba(0,0,0,0.1)",
              margin: 8,
            }}
            data-bs-toggle="modal"
            data-bs-target="#label-dialog"
          >
            <i className="fa-solid fa-gear text-black" style={{ fontSize: 12 }}></i>
          </span>
          <span
            onClick={() => navigate(-1)}
            className="d-flex align-items-center justify-content-center bg-white rounded-circle"
            style={{
              cursor: "pointer",
              width: 24,
              height: 24,
              boxShadow: "0 0 0 1px rgba(0,0,0,0.1)",
              margin: 8,
              color: "#dc3545",
              fontWeight: "bold",
            }}
          >
            ×
          </span>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">
              Round Name <span className="text-danger">*</span>
            </label>
            <input type="text" className="form-control" placeholder="Enter Round Name" />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Expected Average Rating</label>
            <div className="pt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <i
                  key={star}
                  className="bi bi-star-fill me-1 fs-5"
                  style={{
                    cursor: "pointer",
                    color: (hover || rating) >= star ? "#ffc107" : "#e4e5e9",
                  }}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(0)}
                ></i>
              ))}
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Interview Type</label>
            <input type="text" className="form-control" />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">
              Interviewers <span className="text-danger">*</span>
            </label>
            <textarea className="form-control" rows="3" placeholder="Enter Interviewers" />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-4">
            <label className="form-label">
              Designation <span className="text-danger">*</span>
            </label>
            <input type="text" className="form-control" placeholder="Enter Designation" />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">
            Expected Skillset <span className="text-danger">*</span>
          </label>
          <div className="table-responsive">
            <table className="table table-bordered table-sm">
              <thead className="table-light text-center align-middle small">
                <tr>
                  <th style={{ width: "5%" }}>No.</th>
                  <th>Skill</th>
                  <th>Description</th>
                  <th style={{ width: "10%" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {skills.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center text-muted py-3">
                      No Data
                    </td>
                  </tr>
                ) : (
                  skills.map((row, index) => (
                    <tr key={row.id}>
                      <td className="text-center small">{index + 1}</td>
                      <td>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={row.skill}
                          onChange={(e) => updateField(row.id, "skill", e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={row.description}
                          onChange={(e) => updateField(row.id, "description", e.target.value)}
                        />
                      </td>
                      <td className="text-center">
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleRemoveRow(row.id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-2">
            <button className="btn btn-primary btn-sm me-2" onClick={addRow}>
              Add Row
            </button>
            <button className="btn btn-danger btn-sm" onClick={handleRemoveAll}>
              Remove All
            </button>
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-end mt-3">
        <button className="btn btn-success btn-sm">Save</button>
      </div>
    </div>
  );
};

export default NewInterviewRound;
