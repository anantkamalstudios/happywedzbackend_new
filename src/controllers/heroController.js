// const db = require("../models");
// const Hero = db.Hero;

// // Create
// exports.createHero = async (req, res) => {
//     try {
//         const hero = await Hero.create({
//             title: req.body.title,
//             image: req.file ? req.file.filename : null,
//         });
//         res.json(hero);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// // Read
// exports.getHeroes = async (_req, res) => {
//     const heroes = await Hero.findAll({ where: { isDeleted: false } });
//     res.json(heroes);
// };

// // Update
// exports.updateHero = async (req, res) => {
//     try {
//         await Hero.update(
//             {
//                 title: req.body.title,
//                 image: req.file ? req.file.filename : req.body.image,
//             },
//             { where: { id: req.params.id } }
//         );
//         res.json({ msg: "Hero updated" });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// // Soft Delete
// exports.deleteHero = async (req, res) => {
//     await Hero.update({ isDeleted: true }, { where: { id: req.params.id } });
//     res.json({ msg: "Hero soft deleted" });
// };
const db = require("../models");
const Hero = db.Hero;

exports.createHero = async (req, res) => {
    try {
        const hero = await Hero.create(req.body);
        res.json(hero);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getHeroes = async (_req, res) => {
    try {
        const heroes = await Hero.findAll({ include: "navbar" });
        res.json(heroes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
