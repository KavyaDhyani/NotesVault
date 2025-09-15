import express from "express";

import {getNote, createNote, updateNote, deleteNote} from "../controllers/note.controllers.js"

const router = express.Router();

router.route("/").get(getNote).post(createNote)

router.route("/:id").patch(updateNote).delete(deleteNote);

export default router;
