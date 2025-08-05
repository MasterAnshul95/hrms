import React from "react";
import { useNavigate } from "react-router-dom";
import BreadcrumbComponent from "../../layout/BreadcrumbComponent";

const NewJobOpening = () => {
  const navigate = useNavigate();

  const breadcrumbItems = [
    { label: "Home", path: "/" },
    { label: "Job Openings", path: "/job-openings" },
    { label: "New Job Opening" }
  ];

  return (
    <div className="container mt-3">
      <BreadcrumbComponent items={breadcrumbItems} />

      <div className="d-flex justify-content-center align-items-center">
        <h5 className="fw-bold text-center">New Job Opening</h5>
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

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">
              Job Title <span className="text-danger">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Status</label>
            <select className="form-select">
              <option value="">Select</option>
              <option value="Pending">Pending</option>
              <option value="Complete">Complete</option>
            </select>
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Designation</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Posted On</label>
            <input type="date" className="form-control" />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6"></div>
          <div className="col-md-6">
            <label className="form-label">Closes On</label>
            <input type="date" className="form-control" />
          </div>
        </div>

        <h6 className="mt-4">Company Details</h6>
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">
              Company <span className="text-danger">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Employment Type</label>
            <input type="text" className="form-control" />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Department</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Location</label>
            <input type="text" className="form-control" />
          </div>
        </div>

        <div className="form-check form-switch mb-3">
          <input className="form-check-input" type="checkbox" id="publishWebsite" />
          <label className="form-check-label" htmlFor="publishWebsite">
            Publish on website
          </label>
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea className="form-control" rows="4"></textarea>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Currency</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6">
            <label className="form-label">Salary Paid Per</label>
            <input type="text" className="form-control" />
          </div>
        </div>

        <div className="row mb-3 align-items-center">
          <div className="col-md-6">
            <label className="form-label">Lower Range</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6 d-flex align-items-center pt-4">
            <div className="form-check form-switch">
              <input className="form-check-input" type="checkbox" id="publishSalaryRange" />
              <label className="form-check-label" htmlFor="publishSalaryRange">
                Publish Salary Range
              </label>
            </div>
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Upper Range</label>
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

export default NewJobOpening;
