import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BreadcrumbComponent from "../../layout/BreadcrumbComponent";

const NewStaffingPlan = () => {
  const navigate = useNavigate();
  const [staffingRows, setStaffingRows] = useState([{ id: 1 }]);

  const handleAddRow = () => {
    setStaffingRows([...staffingRows, { id: staffingRows.length + 1 }]);
  };

  const handleRemoveRow = (index) => {
    const updated = [...staffingRows];
    updated.splice(index, 1);
    setStaffingRows(updated);
  };

  const handleRemoveAll = () => {
    setStaffingRows([]);
  };

  const breadcrumbItems = [
    { label: "Home", path: "/" },
    { label: "Staffing", path: "/job" },
    { label: "New Staffing Plan" },
  ];

  return (
    <div className="container mt-3">
      <BreadcrumbComponent items={breadcrumbItems} />

      <div className="d-flex justify-content-center align-items-center mb-3">
          <h5 className="fw-bold text-center">New Staffing Plan</h5>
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
          <div className="col-md-6">
            <label className="form-label">
              Name <span className="text-danger">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6">
            <label className="form-label">
              From Date <span className="text-danger">*</span>
            </label>
            <input type="date" className="form-control" />
          </div>

          <div className="col-md-6 mt-3">
            <label className="form-label">
              Company <span className="text-danger">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6 mt-3">
            <label className="form-label">
              To Date <span className="text-danger">*</span>
            </label>
            <input type="date" className="form-control" />
          </div>

          <div className="col-md-6 mt-3">
            <label className="form-label">Department</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6 mt-3"></div>
        </div>

        <hr className="my-4" />

        <h6>Details</h6>
        <span className="mb-3 d-inline-block">Get Job Requisitions</span>

        <div className="table-responsive">
          <table className="table table-bordered table-sm">
            <thead className="table-light">
              <tr>
                <th style={{ width: "5%", textAlign: "center" }}>No.</th>
                <th>Designation</th>
                <th>Vacancies</th>
                <th>Estimated Cost Per Position</th>
                <th>Total Estimated Cost</th>
                <th>Number Of Positions</th>
                <th style={{ width: "5%" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {staffingRows.map((row, index) => (
                <tr key={index}>
                  <td className="text-center">{index + 1}</td>
                  <td>
                    <input type="text" className="form-control form-control-sm" />
                  </td>
                  <td>
                    <input type="number" className="form-control form-control-sm" />
                  </td>
                  <td>
                    <input type="text" className="form-control form-control-sm" />
                  </td>
                  <td>
                    <input type="text" className="form-control form-control-sm" />
                  </td>
                  <td>
                    <input type="number" className="form-control form-control-sm" />
                  </td>
                  <td>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleRemoveRow(index)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-start gap-2 mt-2">
          <button className="btn btn-primary btn-sm" onClick={handleAddRow}>
            Add Row
          </button>
          <button className="btn btn-danger btn-sm" onClick={handleRemoveAll}>
            Remove All
          </button>
        </div>

        <div className="row mt-4">
          <div className="col-md-6">
            <label className="form-label">Total Estimated Budget</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-6"></div>
        </div>

        
      </div>
      <div className="d-flex justify-content-end mt-3">
        <button className="btn btn-success btn-sm">Save</button>
      </div>
    </div>
  );
};

export default NewStaffingPlan;
