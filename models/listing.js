const mongoose= require("mongoose");
const Schema = mongoose.Schema;

const listingSchema= new Schema({
    title: {
        type:String,
        required: true,
    },
    description: {
        type: String,
        required: true
    },
    image: {
        filename: String,
        url:{
            type:String,
        default:
            "https://www.istockphoto.com/photo/small-boy-embracing-sweetly-his-dog-gm688531724-126658087",
        },
    },
    price:{ type: Number, required: true },
    location: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true
    },
});

const Listing= mongoose.model("Listing", listingSchema);
module.exports= Listing;