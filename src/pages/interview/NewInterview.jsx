import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BreadcrumbComponent from "../../layout/BreadcrumbComponent";

const NewInterview = () => {
  const [activeTab, setActiveTab] = useState("details");
  const [interviewers, setInterviewers] = useState([]);
  const [skills, setSkills] = useState([]);
  const navigate = useNavigate();

  const handleAddInterviewer = () => {
    setInterviewers([...interviewers, { name: "" }]);
  };

  const handleRemoveInterviewer = (index) => {
    setInterviewers(interviewers.filter((_, i) => i !== index));
  };

  const handleRemoveAllInterviewers = () => {
    setInterviewers([]);
  };

  const handleInterviewerChange = (index, value) => {
    const updated = [...interviewers];
    updated[index].name = value;
    setInterviewers(updated);
  };

  const handleAddSkill = () => {
    setSkills([...skills, { skill: "", rating: 0 }]);
  };

  const handleRemoveSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const handleRemoveAllSkills = () => {
    setSkills([]);
  };

  const handleSkillChange = (index, value) => {
    const updated = [...skills];
    updated[index].skill = value;
    setSkills(updated);
  };

  const setSkillRating = (index, value) => {
    const updated = [...skills];
    updated[index].rating = value;
    setSkills(updated);
  };

  const breadcrumbItems = [
    { label: "Home", path: "/" },
    { label: "Interview", path: "/interview" },
    { label: "New Interview" },
  ];

  return (
    <div className="container mt-3">
      <BreadcrumbComponent items={breadcrumbItems} />

      <h5 className="text-center fw-bold mb-3">New Interview</h5>

      <ul className="nav nav-tabs mt-3">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "details" ? "active" : ""}`}
            onClick={() => setActiveTab("details")}
          >
            Details
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "feedback" ? "active" : ""}`}
            onClick={() => setActiveTab("feedback")}
          >
            Feedback
          </button>
        </li>
      </ul>

      <div className="card shadow-sm border-0 p-1 px-4 position-relative">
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

        {/* === Details Tab === */}
        {activeTab === "details" && (
          <>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">
                  Interview Round <span className="text-danger">*</span>
                </label>
                <input type="text" className="form-control" />
              </div>
              <div className="col-md-6">
                <label className="form-label">
                  Status <span className="text-danger">*</span>
                </label>
                <select className="form-select">
                  <option>Pending</option>
                  <option>Completed</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">
                  Job Applicant <span className="text-danger">*</span>
                </label>
                <input type="text" className="form-control" />
              </div>
              <div className="col-md-6">
                <label className="form-label">
                  Scheduled On <span className="text-danger">*</span>
                </label>
                <input type="date" className="form-control" />
              </div>
              <div className="col-md-6">
                <label className="form-label">Resume Link</label>
                <input type="text" className="form-control" />
              </div>
              <div className="col-md-6">
                <label className="form-label">
                  From Time <span className="text-danger">*</span>
                </label>
                <input type="time" className="form-control" />
              </div>
              <div className="col-md-6 offset-md-6">
                <label className="form-label">
                  To Time <span className="text-danger">*</span>
                </label>
                <input type="time" className="form-control" />
              </div>
            </div>

            {/* Interviewers Table */}
            <div className="mt-4">
              <label className="form-label">
                Interviewers <span className="text-danger">*</span>
              </label>
              <table className="table table-sm table-bordered">
                <thead className="table-light">
                  <tr>
                    <th className="text-center" style={{ width: "50px" }}>No.</th>
                    <th>Interviewer</th>
                    <th style={{ width: "100px" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {interviewers.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="text-center">No Data</td>
                    </tr>
                  ) : (
                    interviewers.map((item, index) => (
                      <tr key={index}>
                        <td className="text-center">{index + 1}</td>
                        <td>
                          <input
                            type="text"
                            className="form-control"
                            value={item.name}
                            onChange={(e) => handleInterviewerChange(index, e.target.value)}
                          />
                        </td>
                        <td>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleRemoveInterviewer(index)}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              <button className="btn btn-primary btn-sm me-2" onClick={handleAddInterviewer}>
                Add Row
              </button>
              <button className="btn btn-danger btn-sm" onClick={handleRemoveAllInterviewers}>
                Remove All
              </button>
            </div>

            <div className="mt-4">
              <label className="form-label">Interview Summary</label>
              <textarea className="form-control" rows="6" />
            </div>
          </>
        )}

        {/* === Feedback Tab === */}
        {activeTab === "feedback" && (
          <>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">
                  Interview <span className="text-danger">*</span>
                </label>
                <input type="text" className="form-control" />
              </div>
              <div className="col-md-6">
                <label className="form-label">
                  Interviewer <span className="text-danger">*</span>
                </label>
                <input type="text" className="form-control" />
              </div>
              <div className="col-md-6 offset-md-6">
                <label className="form-label">
                  Result <span className="text-danger">*</span>
                </label>
                <select className="form-select">
                  <option>Pass</option>
                  <option>Fail</option>
                </select>
              </div>
            </div>

            {/* Skill Table */}
            <div className="mt-4">
              <label className="form-label">
                Skill Assessment <span className="text-danger">*</span>
              </label>
              <table className="table table-sm table-bordered">
                <thead className="table-light">
                  <tr>
                    <th className="text-center" style={{ width: "50px" }}>No.</th>
                    <th>Skill <span className="text-danger">*</span></th>
                    <th style={{ width: "180px" }}>Rating <span className="text-danger">*</span></th>
                    <th style={{ width: "100px" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {skills.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center">No Data</td>
                    </tr>
                  ) : (
                    skills.map((item, index) => (
                      <tr key={index}>
                        <td className="text-center">{index + 1}</td>
                        <td>
                          <input
                            type="text"
                            className="form-control"
                            value={item.skill}
                            onChange={(e) => handleSkillChange(index, e.target.value)}
                          />
                        </td>
                        <td>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <i
                              key={star}
                              className="bi bi-star-fill me-1"
                              style={{
                                color: item.rating >= star ? "#ffc107" : "#e4e5e9",
                                cursor: "pointer"
                              }}
                              onClick={() => setSkillRating(index, star)}
                            ></i>
                          ))}
                        </td>
                        <td>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleRemoveSkill(index)}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              <button className="btn btn-primary btn-sm me-2" onClick={handleAddSkill}>
                Add Row
              </button>
              <button className="btn btn-danger btn-sm" onClick={handleRemoveAllSkills}>
                Remove All
              </button>
            </div>

            <div className="mt-4">
              <label className="form-label">Feedback</label>
              <textarea className="form-control" rows="6" />
            </div>
          </>
        )}

       
      </div>
       <div className="d-flex justify-content-end mt-4">
          <button className="btn btn-success btn-sm me-3">Save</button>
        </div>
    </div>
  );
};

export default NewInterview;
