import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BreadcrumbComponent from "../../layout/BreadcrumbComponent";

const NewJobRequisition = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("details");

  const breadcrumbItems = [
    { label: "Home", path: "/" },
    { label: "Job Requisition", path: "/job-requisition" },
    { label: "New Job Requisition" }
  ];

  return (
    <div className="container mt-3">
      <BreadcrumbComponent items={breadcrumbItems} />

      <div className="d-flex justify-content-center align-items-center">
        <h5 className="fw-bold text-center">New Job Requisition</h5>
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
              margin: 8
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
              fontWeight: "bold"
            }}
          >
            ×
          </span>
        </div>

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
              className={`nav-link ${activeTab === "description" ? "active" : ""}`}
              onClick={() => setActiveTab("description")}
            >
              Job Description
            </button>
          </li>
        </ul>

        <div className="mt-3">
          {activeTab === "details" && (
            <>
              <div className="row mb-3">
                <div className="col-md-4">
                  <label className="form-label">Naming Series</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-4">
                  <label className="form-label">
                    No. of Positions <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-4">
                  <label className="form-label">
                    Company <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-4">
                  <label className="form-label">
                    Designation <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-4">
                  <label className="form-label">
                    Expected Compensation <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-4">
                  <label className="form-label">
                    Status <span className="text-danger">*</span>
                  </label>
                  <select className="form-control">
                    <option>Pending</option>
                    <option>Completed</option>
                  </select>
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-4">
                  <label className="form-label">Department</label>
                  <input type="text" className="form-control" />
                </div>
              </div>

              <h6 className="mt-4">Requested By</h6>
              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label">
                    Requested By <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
              </div>

              <h6 className="mt-4">Timelines</h6>
              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label">
                    Posting Date <span className="text-danger">*</span>
                  </label>
                  <input type="date" className="form-control" />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Expected By</label>
                  <input type="date" className="form-control" />
                </div>
              </div>
            </>
          )}

          {activeTab === "description" && (
            <>
              <h6>Job Description</h6>
              <textarea
                className="form-control"
                rows={6}
                placeholder="Enter job description here..."
              ></textarea>
            </>
          )}
        </div>
      </div>
       <div className="d-flex justify-content-end mt-3">
        <button className="btn btn-success btn-sm">Save</button>
      </div>
    </div>
  );
};

export default NewJobRequisition;
