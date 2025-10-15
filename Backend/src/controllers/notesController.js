import Note from "../models/Note.js"
export async function getallnotes(req,res) {
try
{
const notes = await Note.find().sort({createdAt:-1}); // -1 means newest first and 1 means oldest first
res.status(200).json(notes);
}
catch(error)
{
    console.error("Error in getallnotes:", error);
    res.status(500).json({message:error.message});
}
};

export async function getnotebyid(req,res) {
    try {
        const note = await Note.findById(req.params.id); 
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json(note);
    } catch (error) {
        console.log("Error in getnotebyid controller", error);
        res.status(500).json({message:"Server Error"});
    }
}


export async function createnote(req,res) {
 try {
    const {title,content}=req.body;
    const note = new Note({title,
        content
    });
    const savedNote = await note.save();
    res.status(201).json(savedNote);
 } catch (error) {
    console.log("Error in createnote controller",error);
    res.status(500).json({message:error.message});
}
};


export async function updatenote(req,res) {
try {
   const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
        req.params.id,
      { title, content },
      { new: true }
    );

    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json(updatedNote);
} catch (error) {
   console.log("Error in updatenote controller",error);
    res.status(500).json({message:error.message});
  
}

};


export async function deletenote(req,res) {
try {
    const deletednote = await Note.findByIdAndDelete(req.params.id);  
    if (!deletednote) return res.status(404).json({ message: "Note not found" });
    res.status(200).json({message:"Post deleted successfully!"})
} catch (error) {
    console.log("Error in deletenote controller",error);
    res.status(500).json({message:error.message});
}};