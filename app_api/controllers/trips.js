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



module.exports = {
    tripsList,
    tripsFindByCode
};