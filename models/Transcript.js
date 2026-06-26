import mongoose from "mongoose";

const transcriptSchema = new mongoose.Schema({

lecture:{

type:mongoose.Schema.Types.ObjectId,

ref:"Lecture"

},

content:String

},

{

timestamps:true

});

export default mongoose.model(

"Transcript",

transcriptSchema

);