const sequelize = require("../../config/database");

const Hero = require("./Hero");
const RealWeddingPhotos = require("./RealWeddingPhotos");


const InspirationTeasers = require("./InspirationTeasers");


const PopularVenues = require("./PopularVenues");
const PlanPerfectDay = require("./PlanPerfectDay");

const Faq = require("./Faq");

module.exports = {
    sequelize,
    Hero, RealWeddingPhotos, InspirationTeasers,
    PopularVenues, PlanPerfectDay, Faq
};
