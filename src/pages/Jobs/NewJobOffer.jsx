import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BreadcrumbComponent from "../../layout/BreadcrumbComponent";

const NewJobOffer = () => {
  const navigate = useNavigate();

  const breadcrumbItems = [
    { label: "Home", path: "/" },
    { label: "Job Offer", path: "/job-offer" },
    { label: "New Job Offer" },
  ];

  const [offerTerms, setOfferTerms] = useState([{ id: 1, term: "", description: "" }]);

  const handleAddRow = () => {
    const newId = offerTerms.length + 1;
    setOfferTerms([...offerTerms, { id: newId, term: "", description: "" }]);
  };

  const handleRemoveRow = (id) => {
    setOfferTerms(offerTerms.filter((row) => row.id !== id));
  };

  const handleRemoveAll = () => {
    setOfferTerms([]);
  };

  const handleChange = (id, field, value) => {
    setOfferTerms(
      offerTerms.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  return (
    <div className="container mt-3">
      <BreadcrumbComponent items={breadcrumbItems} />

      <div className="d-flex justify-content-center align-items-center">
        <h5 className="fw-bold text-center">New Job Offer</h5>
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

        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Job Applicant <span className="text-danger">*</span></label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6 mb-3">
            <label>Status</label>
            <input type="text" className="form-control" />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6"></div>
          <div className="col-md-6 mb-3">
            <label>Offer Date <span className="text-danger">*</span></label>
            <input type="date" className="form-control" />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6"></div>
          <div className="col-md-6 mb-3">
            <label>Designation <span className="text-danger">*</span></label>
            <input type="text" className="form-control" />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6"></div>
          <div className="col-md-6 mb-3">
            <label>Company <span className="text-danger">*</span></label>
            <input type="text" className="form-control" />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Job Offer Term Template</label>
            <input type="text" className="form-control" />
          </div>
        </div>

        <h6>Job Offer Terms</h6>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th style={{ width: "10%" }}>No.</th>
              <th>Offer Term <span className="text-danger">*</span></th>
              <th>Value / Description <span className="text-danger">*</span></th>
              <th style={{ width: "10%" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {offerTerms.map((row, index) => (
              <tr key={row.id}>
                <td>{index + 1}</td>
                <td>
                  <input
                    type="text"
                    className="form-control"
                    value={row.term}
                    onChange={(e) => handleChange(row.id, "term", e.target.value)}
                  />
                </td>
                <td>
                  <input
                    type="text"
                    className="form-control"
                    value={row.description}
                    onChange={(e) => handleChange(row.id, "description", e.target.value)}
                  />
                </td>
                <td>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => handleRemoveRow(row.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="d-flex mb-3">
          <button className="btn btn-primary btn-sm me-2" onClick={handleAddRow}>
            Add Row
          </button>
          <button className="btn btn-danger btn-sm" onClick={handleRemoveAll}>
            Remove All
          </button>
        </div>

        <h6>Select Terms and Conditions</h6>
        <div className="row">
          <div className="col-md-6 mb-3">
            <input type="text" className="form-control" />
          </div>
        </div>

        <h6>Terms and Conditions</h6>
        <div className="mb-3">
          <textarea className="form-control" rows={8}></textarea>
        </div>

        <details className="mb-3">
          <summary><strong>Printing Details</strong></summary>
          <div className="row mt-2">
            <div className="col-md-6 mb-3">
              <label>Letter Head</label>
              <input type="text" className="form-control" />
            </div>
            <div className="col-md-6 mb-3">
              <label>Print Heading</label>
              <input type="text" className="form-control" />
            </div>
          </div>
        </details>

        
      </div>
      <div className="d-flex justify-content-end mt-3">
          <button className="btn btn-success btn-sm ">Save</button>
        </div>
    </div>
  );
};

export default NewJobOffer;
