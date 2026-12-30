const Note = require("../models/note.model");

const addNote = async (req, res) => {
  const { title, content, tags } = req.body;

  if (!title) {
    return res.status(400).json({ error: true, message: "Title is required" });
  }
  if (!content) {
    return res
      .status(400)
      .json({ error: true, message: "Content is required" });
  }

  const note = new Note({
    title,
    content,
    tags: Array.isArray(tags) ? tags : [],
    userId: req.user._id,
  });

  await note.save();
  req.log.info({ userId: req.user._id, noteId: note._id }, "Note created");

  return res.json({ error: false, note, message: "Note added successfully" });
};

const editNote = async (req, res) => {
  const { noteId, title, content, tags, isPinned } = req.body;

  if (!noteId) {
    return res.status(400).json({ error: true, message: "noteId is required" });
  }
  if (
    title === undefined &&
    content === undefined &&
    tags === undefined &&
    isPinned === undefined
  ) {
    return res
      .status(400)
      .json({ error: true, message: "No changes provided" });
  }

  const note = await Note.findOne({ _id: noteId, userId: req.user._id });
  if (!note) {
    return res.status(404).json({ error: true, message: "Note not found" });
  }

  if (title !== undefined) note.title = title;
  if (content !== undefined) note.content = content;
  if (tags !== undefined) note.tags = tags;
  if (isPinned !== undefined) note.isPinned = isPinned;

  await note.save();
  req.log.info({ userId: req.user._id, noteId }, "Note updated");

  return res.json({ error: false, note, message: "Note updated successfully" });
};

const getAllNotes = async (req, res) => {
  const notes = await Note.find({ userId: req.user._id }).sort({
    isPinned: -1,
    createdOn: -1,
  });
  return res.json({
    error: false,
    notes,
    message: "Notes fetched successfully",
  });
};

const deleteNote = async (req, res) => {
  const { noteId } = req.params;

  const note = await Note.findOne({ _id: noteId, userId: req.user._id });
  if (!note) {
    return res.status(404).json({ error: true, message: "Note not found" });
  }

  await Note.deleteOne({ _id: noteId, userId: req.user._id });
  req.log.info({ userId: req.user._id, noteId }, "Note deleted");

  return res.json({ error: false, message: "Note deleted successfully" });
};

const updateIsPinned = async (req, res) => {
  const { noteId } = req.params;
  const { isPinned } = req.body;

  const note = await Note.findOne({ _id: noteId, userId: req.user._id });
  if (!note) {
    return res.status(404).json({ error: true, message: "Note not found" });
  }

  note.isPinned = !!isPinned;
  await note.save();

  return res.json({ error: false, note, message: "Note updated successfully" });
};

const searchNotes = async (req, res) => {
  const { query } = req.query;

  if (!query) {
    return res
      .status(400)
      .json({ error: true, message: "Search query is required" });
  }

  const notes = await Note.find({
    userId: req.user._id,
    $or: [
      { title: { $regex: query, $options: "i" } },
      { content: { $regex: query, $options: "i" } },
    ],
  }).sort({ isPinned: -1, createdOn: -1 });

  return res.json({ error: false, notes, message: "Search results fetched" });
};

module.exports = {
  addNote,
  editNote,
  getAllNotes,
  deleteNote,
  updateIsPinned,
  searchNotes,
};
