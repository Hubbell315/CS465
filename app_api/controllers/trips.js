const mongoose = require('mongoose');
const Trip = require('../models/travlr');
const Model = mongoose.model('trips');

// GET: /trips lists all trips
// must include HTML status code 200 or 400 
// and JSON message to requesting client



const tripsList = async(req, res) => {
    const q = await Model
        .find({})
        .exec();

        // uncomment to show results of query in console
        // console.log(q);

    if(!q){
        // database returned no data
        return res
            .status(404)
            .json(err);
    } else{
        // return resulting trip list
        return res
            .status(200)
            .json(q);
    }
};

const tripsFindByCode = async(req, res) => {
    const q = await Model
        .find({'code' : req.params.tripCode}) // returns single record
        .exec();

        // uncomment to show results of query in console
        // console.log(q);

    if(!q){
        // database returned no data
        return res
            .status(404)
            .json(err);
    } else{
        // return resulting trip list
        return res
            .status(200)
            .json(q);
    }
};

const tripsAddTrip = async(req, res) => {
    const newTrip = {
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
    };

    const q = await Model
        .create(newTrip);

    if(!q){
        return res
            .status(400)
            .json(err);
    } else {
        return res
            .status(201)
            .json(q);
    }
};

// PUT: /trips/:tripCode - Updates an existing Trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsUpdateTrip = async (req, res) => {

    // Uncomment for debugging
    console.log(req.params);
    console.log(req.body);

    const q = await Model
        .findOneAndUpdate(
            { 'code': req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            }
        )
        .exec();

        if (!q) {
            // Database returned no data
            return res
                .status(400)
                .json({ message: "Trip not found" });

        } else {
            // Return resulting updated trip
            return res
                .status(201)
                .json(q);
        }


};

// DELETE: /trips/:tripCode - Deletes an existing Trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsDeleteTrip = async (req, res) => {

    // Uncomment for debugging
    console.log(req.params);

    const q = await Model
        .findOneAndDelete({ 'code': req.params.tripCode })
        .exec();

    if (!q) {
        // Database returned no data
        return res
            .status(404)
            .json({ message: "Trip not found" });

    } else {
        // Return resulting deleted trip
        return res
            .status(200)
            .json(q);
    }
};


module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};