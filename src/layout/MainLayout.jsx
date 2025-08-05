import React from "react";
import { Routes, Route } from "react-router-dom";
import AppointmentLetterTemplate from "../pages/Appointment/AppointmentLetterTemplate";
import Home from "./Home";
import NewAppointmentLetter from "../pages/Appointment/NewAppointmentLetter ";
import NewInterviewType from "../pages/interview/NewInterviewType";
import NewInterviewRound from "../pages/interview/NewInterviewRound";
import NewStaffingPlan from "../pages/JObs/NewStaffingPlan";
import NewJobRequistion from "../pages/Jobs/NewJobRequistion";
import NewJobOpening from "../pages/Jobs/NewJObOpening";
import NewJobApplicant from "../pages/Jobs/NewJobApplicant";
import NewJobOffer from "../pages/Jobs/NewJobOffer";
import NewEmployeeReferral from "../pages/Jobs/NewEmployeeReferral";
import NewInterview from "../pages/interview/NewInterview";

const MainLayout = () => {
  return (
    <main className="container py-4">
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/appointment/appointment-letter" element={<AppointmentLetterTemplate />} />
        <Route path="/appointment/new-appointment-letter" element={<NewAppointmentLetter />} />
        <Route path="/interview/new-interview-type" element={<NewInterviewType />} />
        <Route path="/interview/new-interview-round" element={<NewInterviewRound />} />
        <Route path="interview/new-interview" element={<NewInterview />} />
        <Route path="/job/new-staffing-plan" element={<NewStaffingPlan />} />
        <Route path="/job/new-job-opening" element={< NewJobOpening/>} />
        <Route path="/job/new-job-requisition" element={<NewJobRequistion />} />
        <Route path="/job/new-job-applicant" element={< NewJobApplicant/>} />
        <Route path="/job/new-job-offer" element={< NewJobOffer/>} />
        <Route path="/job/new-employee-referral" element={< NewEmployeeReferral/>} />
      </Routes>
    </main>
  );
};

export default MainLayout;
