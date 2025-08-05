import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BreadcrumbComponent from "../../layout/BreadcrumbComponent";

const NewAppointmentLetter = () => {
  const [terms, setTerms] = useState([{ id: 1, title: "", description: "" }]);
  const navigate = useNavigate();

  const breadcrumbItems = [
    { label: "Home", path: "/" },
    { label: "Appointment Letter", path: "/appointment-letter" },
    { label: "New Appointment Letter" },
  ];

  const handleAddRow = () => {
    setTerms((prev) => [...prev, { id: prev.length + 1, title: "", description: "" }]);
  };

  const handleRemoveRow = (id) => {
    setTerms((prev) => prev.filter((term) => term.id !== id));
  };

  const handleRemoveAll = () => {
    setTerms([]);
  };

  const handleInputChange = (index, field, value) => {
    const updatedTerms = [...terms];
    updatedTerms[index][field] = value;
    setTerms(updatedTerms);
  };

  return (
    <div className="container mt-3">
      <BreadcrumbComponent items={breadcrumbItems} />

      <h5 className="text-center fw-semibold mb-3">New Appointment Letter</h5>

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

        <div className="row mb-3">
          <div className="col-md-6 mb-3">
            <label className="form-label">
              Job Applicant <span className="text-danger">*</span>
            </label>
            <input className="form-control form-control-sm" type="text" />
          </div>
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label">
                Company <span className="text-danger">*</span>
              </label>
              <input className="form-control form-control-sm" type="text" />
            </div>
            <div className="mb-3">
              <label className="form-label">
                Appointment Date <span className="text-danger">*</span>
              </label>
              <input className="form-control form-control-sm" type="date" />
            </div>
            <div className="mb-3">
              <label className="form-label">
                Appointment Letter Template <span className="text-danger">*</span>
              </label>
              <input className="form-control form-control-sm" type="text" />
            </div>
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">
            Introduction <span className="text-danger">*</span>
          </label>
          <textarea className="form-control" rows="5"></textarea>
        </div>

        <div className="mb-3">
          <label className="form-label">Terms</label>
          <div className="table-responsive mx-n1 px-1">
            <table className="table table-sm border-top border-translucent fs-9 mb-0">
              <thead className="text-center align-middle small">
                <tr>
                  <th style={{ width: "5%" }}>No.</th>
                  <th style={{ width: "30%" }}>
                    Title <span className="text-danger">*</span>
                  </th>
                  <th>
                    Description <span className="text-danger">*</span>
                  </th>
                  <th style={{ width: "10%" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {terms.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center text-muted py-3">
                      No Data
                    </td>
                  </tr>
                ) : (
                  terms.map((term, index) => (
                    <tr key={term.id}>
                      <td className="text-center">{index + 1}</td>
                      <td>
                        <input
                          className="form-control form-control-sm"
                          value={term.title}
                          onChange={(e) => handleInputChange(index, "title", e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          className="form-control form-control-sm"
                          value={term.description}
                          onChange={(e) => handleInputChange(index, "description", e.target.value)}
                        />
                      </td>
                      <td className="text-center">
                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleRemoveRow(term.id)}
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

          <div className="d-flex gap-2 mt-2">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleAddRow}
            >
              Add Row
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={handleRemoveAll}
              disabled={terms.length === 0}
            >
              Remove All
            </button>
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Closing Notes</label>
          <textarea className="form-control" rows="5" />
        </div>

        
      </div>
      <div className="d-flex justify-content-end mt-3">
          <button className="btn btn-success btn-sm">Save</button>
        </div>
    </div>
  );
};

export default NewAppointmentLetter;
