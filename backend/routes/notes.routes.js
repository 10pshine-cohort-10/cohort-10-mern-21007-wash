const express = require("express");
const router = express.Router();
const asyncHandler = require("../middleware/asyncHandler");
const { authenticateToken } = require("../utilities");
const {
  addNote,
  editNote,
  getAllNotes,
  deleteNote,
  updateIsPinned,
  searchNotes,
} = require("../controllers/notes.controller");

router.use(authenticateToken);

router.post("/add-note", asyncHandler(addNote));
router.put("/edit-note", asyncHandler(editNote));
router.get("/get-all-notes", asyncHandler(getAllNotes));
router.delete("/delete-note/:noteId", asyncHandler(deleteNote));
router.put("/update-note-isPinned/:noteId", asyncHandler(updateIsPinned));
router.get("/search-notes", asyncHandler(searchNotes));

module.exports = router;
