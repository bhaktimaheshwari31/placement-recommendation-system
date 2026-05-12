const express= require("express");
const app = express();
const mongoose= require("mongoose");
const Listing= require("./models/listing.js");
const path= require("path");
const methodOverride= require("method-override");
const ejsMate= require("ejs-mate");
const wrapAsync=require("./utils/wrapAsync.js");
const ExpressError=require("./utils/ExpressError.js");


app.use(express.urlencoded({ extended: true}));
app.use(methodOverride("_method"));
// getting-started.js


const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/wanderlust";

main()
.then(() => {
    console.log("Connected to DB");
})
.catch((err)=> {
    console.log(err);
});

async function main() {
  await mongoose.connect(MONGO_URL);
};

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.redirect("/listings");
});

//index route
// index route
app.get("/listings", wrapAsync(async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
}));

    //new route
    app.get("/listings/new",(req,res)=>{
        res.render("listings/new.ejs");
    });

    //create Route
    app.post("/listings",wrapAsync(async (req, res,next)=>{
        if(!req.body.listing){
            throw new ExpressError(400, "Send valid data for listing")
        }
    
            const newListing= new Listing(req.body.listing);
        await newListing.save();
        res.redirect("/listings");

        
       
    }));
    //show route
    app.get("/listings/:id",wrapAsync(async(req,res)=>{
        let{id}= req.params;
        const  listing= await Listing.findById(id);
        res.render("listings/show.ejs",{listing});
    }));

    //edit route
    app.get("/listings/:id/edit",wrapAsync(async (req,res)=>{
        let{id}= req.params;
        const  listing= await Listing.findById(id);
        res.render("listings/edit.ejs",{listing});

    }));
    //update route
    app.put("/listings/:id", wrapAsync (async(req,res)=>{
        let{id}= req.params;
        await Listing.findByIdAndUpdate(id, {...req.body.listing});
        res.redirect(`/listings/${id}`);
    }));
    //delete route
    app.delete("/listings/:id", wrapAsync(async(req,res)=>{
        let{id}=req.params;
        await Listing.findByIdAndDelete(id);
        res.redirect("/listings");
    }));

    app.use((req,res,next)=>{
    next(new ExpressError("Page is not found",404));
});

    app.use((err,req,res,next)=>
    {
        let {statusCode=500 , message="Something went wrong"}= err;
        res.status(statusCode).send(message);
    });



    
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Server is listening to port ${PORT}`);
});