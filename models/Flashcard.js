import mongoose from "mongoose";

const flashcardSchema = new mongoose.Schema({

lecture:{

type:mongoose.Schema.Types.ObjectId,

ref:"Lecture"

},

cards:Array

},

{

timestamps:true

});

export default mongoose.model(

"Flashcard",

flashcardSchema

);