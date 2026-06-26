import mongoose from "mongoose";

const analyticsSchema = new mongoose.Schema({

user:{

type:mongoose.Schema.Types.ObjectId,

ref:"User"

},

lecture:{

type:mongoose.Schema.Types.ObjectId,

ref:"Lecture"

},

totalQuestions:{

type:Number,

default:0

},

studyTime:{

type:Number,

default:0

}

},

{

timestamps:true

});

export default mongoose.model(

"Analytics",

analyticsSchema

);