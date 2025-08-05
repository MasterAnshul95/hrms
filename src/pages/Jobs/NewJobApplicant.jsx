import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import BreadcrumbComponent from "../../layout/BreadcrumbComponent";

const NewJobApplicant = () => {
  const navigate = useNavigate();

  const breadcrumbItems = [
    { label: "Home", path: "/" },
    { label: "Job Applicant", path: "/job-applicant" },
    { label: "New Job Applicant" },
  ];

  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const handleAttachClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setSelectedFile(file);
  };

  const handleStarClick = (value) => {
    setRating(value);
  };

  const handleStarHover = (value) => {
    setHoverRating(value);
  };

  const handleStarLeave = () => {
    setHoverRating(0);
  };

  return (
    <div className="container mt-3">
      <BreadcrumbComponent items={breadcrumbItems} />

      <div className="d-flex justify-content-center align-items-center">
        <h5 className="fw-bold text-center">New Job Applicant</h5>
      </div>

      <div className="card p-3 position-relative">
        <div className="position-absolute top-0 end-0 d-flex align-items-center">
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

        <details className="mb-3">
          <summary><strong>Interview Summary</strong></summary>
          <p className="mt-2">No Interview has been scheduled.</p>
        </details>

        <h6>Details</h6>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Applicant Name <span className="text-danger">*</span></label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6 mb-3">
            <label>Job Opening</label>
            <input type="text" className="form-control" />
          </div>

          <div className="col-md-6 mb-3">
            <label>Email Address <span className="text-danger">*</span></label>
            <input type="email" className="form-control" />
          </div>
          <div className="col-md-6 mb-3">
            <label>Designation</label>
            <input type="text" className="form-control" />
          </div>

          <div className="col-md-6 mb-3">
            <label>Phone Number</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6 mb-3">
            <label>Status <span className="text-danger">*</span></label>
            <select className="form-control">
              <option>Open</option>
              <option>Closed</option>
            </select>
          </div>

          <div className="col-md-6 mb-3">
            <label>Country</label>
            <input type="text" className="form-control" defaultValue="India" />
          </div>
        </div>

        <h6>Source and Rating</h6>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Source</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6 mb-3">
            <label>Applicant Rating</label>
            <div>
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  style={{
                    fontSize: "24px",
                    color: (hoverRating || rating) >= star ? "#ff9800" : "#ccc",
                    cursor: "pointer",
                    transition: "color 0.2s"
                  }}
                  onClick={() => handleStarClick(star)}
                  onMouseEnter={() => handleStarHover(star)}
                  onMouseLeave={handleStarLeave}
                >
                  ★
                </span>
              ))}
              <span className="ms-2 text-muted">({rating || "No"} Rating)</span>
            </div>
          </div>
        </div>

        <h6>Resume</h6>
        <div className="mb-3">
          <label>Cover Letter</label>
          <textarea className="form-control" rows={5}></textarea>
        </div>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Resume Attachment</label><br />
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
            <button className="btn btn-outline-secondary btn-sm" onClick={handleAttachClick}>
              Attach
            </button>
            {selectedFile && (
              <div className="mt-2">
                <small className="text-muted">Selected File: {selectedFile.name}</small>
              </div>
            )}
          </div>
        </div>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Resume Link</label>
            <input type="text" className="form-control" />
          </div>
        </div>

        <h6>Salary Expectation</h6>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Currency</label>
            <input type="text" className="form-control" defaultValue="INR" />
          </div>
          <div className="col-md-6 mb-3">
            <label>Lower Range</label>
            <input type="text" className="form-control" />
          </div>
        </div>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Upper Range</label>
            <input type="text" className="form-control" />
          </div>
        </div>

        
        </div>
        <div className="d-flex justify-content-end mt-3">
        <button className="btn btn-success btn-sm">Save</button>
      </div>
      </div>

  );
};

export default NewJobApplicant;
