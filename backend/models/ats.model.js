const mongoose = require("mongoose");

const scoreShema = new mongoose.Schema({

    id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },

}, { timestamps: true });

const Score = mongoose.m("Score", scoreSchema);
module.export = Score;