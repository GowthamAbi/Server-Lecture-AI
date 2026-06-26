import mongoose from "mongoose";

const quizSchema = new mongoose.Schema({

lecture:{

type:mongoose.Schema.Types.ObjectId,

ref:"Lecture"

},

questions:Array

},

{

timestamps:true

});

export default mongoose.model(

"Quiz",

quizSchema

);