import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({

user:{

type:mongoose.Schema.Types.ObjectId,

ref:"User"

},

lecture:{

type:mongoose.Schema.Types.ObjectId,

ref:"Lecture"

},

question:String,

answer:String

},

{

timestamps:true

});

export default mongoose.model(

"Chat",

chatSchema

);