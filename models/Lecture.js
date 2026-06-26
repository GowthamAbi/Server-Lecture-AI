import mongoose from "mongoose";

const lectureSchema = new mongoose.Schema({

title:String,

audio:String,

transcript:{

type:String,

default:""

},

summary:{

type:String,

default:""

},

user:{

type:mongoose.Schema.Types.ObjectId,

ref:"User"

}

},

{

timestamps:true

});

export default mongoose.model(

"Lecture",

lectureSchema

);