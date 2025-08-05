import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import BreadcrumbComponent from "../../layout/BreadcrumbComponent";

const NewEmployeeReferral = () => {
  const navigate = useNavigate();

  const breadcrumbItems = [
    { label: "Home", path: "/" },
    { label: "Employee Referral", path: "/employee-referral" },
    { label: "New Employee Referral" },
  ];

  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleAttachClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setSelectedFile(file);
  };

  return (
    <div className="container mt-3">
      <BreadcrumbComponent items={breadcrumbItems} />

      <div className="d-flex justify-content-center align-items-center">
        <h5 className="fw-bold text-center">New Employee Referral</h5>
      </div>

      <div className="border rounded p-4 position-relative">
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

        <div className="row">
          <div className="col-md-6 mb-3">
            <label>First Name <span className="text-danger">*</span></label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6 mb-3">
            <label>Date <span className="text-danger">*</span></label>
            <input type="date" className="form-control" />
          </div>

          <div className="col-md-6 mb-3">
            <label>Last Name <span className="text-danger">*</span></label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6 mb-3">
            <label>Status <span className="text-danger">*</span></label>
            <input type="text" className="form-control" defaultValue="Pending" />
          </div>

          <div className="col-md-6"></div>
          <div className="col-md-6 mb-3">
            <label>Ref. Designation <span className="text-danger">*</span></label>
            <input type="text" className="form-control" />
          </div>
        </div>

        <h6>Referral Details</h6>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Contact No.</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6 mb-3">
            <label>Current Employer</label>
            <input type="text" className="form-control" />
          </div>

          <div className="col-md-6 mb-3">
            <label>Resume Link</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6 mb-3">
            <label>Current Job Title</label>
            <input type="text" className="form-control" />
          </div>

          <div className="col-md-6 mb-3">
            <label>Resume</label><br />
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

        <h6>Referrer Details</h6>
        <div className="row align-items-center">
          <div className="col-md-6 mb-3">
            <label>Referrer <span className="text-danger">*</span></label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6 mb-3 d-flex align-items-center">
            <input type="checkbox" className="form-check-input me-2" />
            <label>Applicable for Referral Bonus</label>
          </div>
        </div>

        <h6>Additional Information</h6>
        <div className="mb-3">
          <label>Why is the Candidate Qualified for this Position?</label>
          <textarea className="form-control" rows={6}></textarea>
        </div>
        <div className="mb-3">
          <label>Work References</label>
          <textarea className="form-control" rows={6}></textarea>
        </div>
      </div>

      <div className="d-flex justify-content-end mt-3">
        <button className="btn btn-success btn-sm">Save</button>
      </div>
    </div>
  );
};

export default NewEmployeeReferral;
