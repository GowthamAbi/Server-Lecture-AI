import mongoose from "mongoose";

const notesSchema = new mongoose.Schema({

lecture:{

type:mongoose.Schema.Types.ObjectId,

ref:"Lecture"

},

transcript:{

type:mongoose.Schema.Types.ObjectId,

ref:"Transcript"

},

summary:String

},

{

timestamps:true

});

export default mongoose.model(

"Notes",

notesSchema

);