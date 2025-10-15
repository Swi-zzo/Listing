import express from 'express';
import { 
    getnotebyid, 
    createnote, 
    updatenote, 
    getallnotes, 
    deletenote }
     from '../controllers/notesController.js';
const router = express.Router();


router.get("/", getallnotes);
router.get("/:id", getnotebyid);
router.post("/", createnote);
router.put("/:id", updatenote);
router.delete("/:id", deletenote);
export default router;
