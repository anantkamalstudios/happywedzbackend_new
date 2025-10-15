module.exports = (sequelize, DataTypes) => {
    const Hero = sequelize.define("Hero", {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        title: { type: DataTypes.STRING, allowNull: false },
        image: { type: DataTypes.STRING, allowNull: false }, // store uploads path
        isDeleted: { type: DataTypes.BOOLEAN, defaultValue: false }
    });
    return Hero;
};
module.exports = (sequelize, DataTypes) => {
    const Hero = sequelize.define("Hero", {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        subtitle: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        image: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        navbarId: {
            type: DataTypes.UUID,
            allowNull: false,
        }
    });

    Hero.associate = (models) => {
        Hero.belongsTo(models.Navbar, { foreignKey: "navbarId", as: "navbar" });
    };

    return Hero;
};
// module.exports = (sequelize, DataTypes) => {
//     const Hero = sequelize.define("Hero", {
//         heading: {
//             type: DataTypes.STRING,
//             allowNull: false,
//         },
//         subheading: {
//             type: DataTypes.STRING,
//         },
//         backgroundImage: {
//             type: DataTypes.STRING,
//         },
//         navbarId: {
//             type: DataTypes.INTEGER,
//             allowNull: false,
//         },
//     });
//     return Hero;
// };
