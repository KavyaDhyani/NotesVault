import Note from "../models/note.model.js";

export const getNote = async(req, res)=>{
    try{
        const { tag } = req.query;
        let filter = {}

        if(tag){
            filter.tags = tag
        }

        const notes = await Note.find(filter)
        
        res.status(200).json({
            success: true,
            count: notes.length,
            data: notes
        })

    } catch(error){
        res.status(500).json({
            success: false,
            message: "server error",
            error: error.message
        })
    }
}


export const createNote = async(req, res)=>{
    try{
        const { title, content, tags } = req.body;

        if(!title || !content){
            return res.status(400).json({
                success: false,
                message: "Both title and content are required"
            })
        }

        const note = await Note.create({
            title,
            content,
            tags
        })

        res.status(201).json({
            success: true,
            data: note
        })
    } catch(error){
        res.status(400).json({
            success: false,
            message: "Error creating note",
            error: error.message
        })
    }
}

export const updateNote = async(req, res)=>{
    try{
        const {title, content, tags} = req.body;
        
        const note = await Note.findByIdAndUpdate(
            req.params.id,
            {title, content, tags},
            {new: true, runValidators: true}
        )

        if(!note){
            return res.status(404).json({
                success: false,
                message: "Note not found"
            })
        }

        res.status(200).json({
            success:true,
            data: note
        })
        
        
    } catch(error){
        res.status(400).json({
            success: false,
            message: "Error updating note",
            error: error.message
        })
    }

}


export const deleteNote = async(req, res)=>{
    try{
        const note = await Note.findByIdAndDelete(req.params.id)

        if(!note){
            return res.status(404).json({
                success: false,
                message: "Note not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Note deleted successfully"
        })
    } catch(error){
        res.status(400).json({
            success: false,
            message: "Error deleting note",
            error: error.message
        })
    }
}