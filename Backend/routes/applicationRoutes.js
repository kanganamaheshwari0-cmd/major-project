const express = require("express");

const {
  applyForJob,
  getMyApplications,
  getApplicants,
  updateApplicationStatus,
  getAllApplications,
} = require("../controllers/applicationController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// =====================================================
// ADMIN - GET ALL APPLICATIONS
// =====================================================

router.get(
  "/all",
  authMiddleware,
  roleMiddleware("admin"),
  getAllApplications
);

// =====================================================
// STUDENT - GET MY APPLICATIONS
// =====================================================

router.get(
  "/my-applications",
  authMiddleware,
  roleMiddleware("student"),
  getMyApplications
);

// =====================================================
// RECRUITER - GET APPLICANTS
// =====================================================

router.get(
  "/applicants",
  authMiddleware,
  roleMiddleware("recruiter"),
  getApplicants
);

// =====================================================
// STUDENT - APPLY FOR JOB
// =====================================================

router.post(
  "/:jobId",
  authMiddleware,
  roleMiddleware("student"),
  applyForJob
);

// =====================================================
// RECRUITER - UPDATE APPLICATION STATUS
// =====================================================

router.patch(
  "/:applicationId/status",
  authMiddleware,
  roleMiddleware("recruiter"),
  updateApplicationStatus
);

module.exports = router;