// // 'use strict';
// // module.exports = (sequelize, DataTypes) => {
// //     const EinviteCard = sequelize.define('EinviteCard', {
// //         name: { type: DataTypes.TEXT, allowNull: false },
// //         card_type: { type: DataTypes.TEXT, allowNull: false, defaultValue: 'Wedding E-Invitations' },
// //         thumbnail_url: DataTypes.TEXT,
// //         background_url: DataTypes.TEXT
// //     }, {
// //         tableName: 'einvite_card',
// //         underscored: true,
// //         timestamps: true,
// //         createdAt: 'created_at',
// //         updatedAt: false
// //     });

// //     const EinviteField = sequelize.define('EinviteField', {
// //         card_id: { type: DataTypes.BIGINT, allowNull: false },
// //         label: { type: DataTypes.TEXT, allowNull: false },
// //         default_text: { type: DataTypes.TEXT, allowNull: false },
// //         x: { type: DataTypes.INTEGER, allowNull: false },
// //         y: { type: DataTypes.INTEGER, allowNull: false },
// //         font_size: { type: DataTypes.INTEGER, allowNull: false },
// //         color: { type: DataTypes.STRING(9), allowNull: false, defaultValue: '#000000' },
// //         font_family: { type: DataTypes.TEXT, allowNull: false, defaultValue: 'Arial' },
// //         position: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 }
// //     }, {
// //         tableName: 'einvite_field',
// //         underscored: true,
// //         timestamps: false
// //     });

// //     // Associations
// //     EinviteCard.hasMany(EinviteField, { foreignKey: 'card_id', as: 'fields', onDelete: 'CASCADE' });
// //     EinviteField.belongsTo(EinviteCard, { foreignKey: 'card_id', as: 'card' });

// //     return { EinviteCard, EinviteField };
// // };
// 'use strict';

// module.exports = (sequelize, DataTypes) => {

//     // -------- Einvite Card --------
//     const EinviteCard = sequelize.define('EinviteCard', {
//         name: { type: DataTypes.TEXT, allowNull: false },
//         card_type: { type: DataTypes.TEXT, allowNull: false, defaultValue: 'Wedding E-Invitations' },
//         thumbnail_url: DataTypes.TEXT,
//         background_url: DataTypes.TEXT,
//         deleted_at: { type: DataTypes.DATE } // for soft delete
//     }, {
//         tableName: 'einvite_card',
//         underscored: true,
//         timestamps: true,
//         createdAt: 'created_at',
//         updatedAt: false,
//         paranoid: true,       // enables soft delete
//         deletedAt: 'deleted_at'
//     });

//     // -------- Einvite Field --------
//     const EinviteField = sequelize.define('EinviteField', {
//         card_id: { type: DataTypes.BIGINT, allowNull: false },
//         label: { type: DataTypes.TEXT, allowNull: false },
//         default_text: { type: DataTypes.TEXT, allowNull: false },
//         x: { type: DataTypes.INTEGER, allowNull: false },
//         y: { type: DataTypes.INTEGER, allowNull: false },
//         font_size: { type: DataTypes.INTEGER, allowNull: false },
//         color: { type: DataTypes.STRING(9), allowNull: false, defaultValue: '#000000' },
//         font_family: { type: DataTypes.TEXT, allowNull: false, defaultValue: 'Arial' },
//         position: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
//         deleted_at: { type: DataTypes.DATE } // for soft delete
//     }, {
//         tableName: 'einvite_field',
//         underscored: true,
//         timestamps: false,
//         paranoid: true,
//         deletedAt: 'deleted_at'
//     });

//     // -------- Associations --------
//     EinviteCard.hasMany(EinviteField, { foreignKey: 'card_id', as: 'fields', onDelete: 'CASCADE' });
//     EinviteField.belongsTo(EinviteCard, { foreignKey: 'card_id', as: 'card' });

//     return { EinviteCard, EinviteField };
// };
// 'use strict';

// module.exports = (sequelize, DataTypes) => {
//     // -------- Einvite Card --------
//     const EinviteCard = sequelize.define('EinviteCard', {
//         name: { type: DataTypes.TEXT, allowNull: false },
//         card_type: { type: DataTypes.TEXT, allowNull: false, defaultValue: 'Wedding E-Invitations' },
//         thumbnail_url: DataTypes.TEXT,
//         background_url: DataTypes.TEXT,
//         deleted_at: { type: DataTypes.DATE }
//     }, {
//         tableName: 'einvite_card',
//         underscored: true,
//         timestamps: true,
//         createdAt: 'created_at',
//         updatedAt: false,
//         paranoid: true,
//         deletedAt: 'deleted_at'
//     });

//     // -------- Einvite Field --------
//     const EinviteField = sequelize.define('EinviteField', {
//         card_id: { type: DataTypes.BIGINT, allowNull: false },
//         label: { type: DataTypes.TEXT, allowNull: false },
//         default_text: { type: DataTypes.TEXT, allowNull: false },
//         x: { type: DataTypes.INTEGER, allowNull: false },
//         y: { type: DataTypes.INTEGER, allowNull: false },
//         font_size: { type: DataTypes.INTEGER, allowNull: false },
//         color: { type: DataTypes.STRING(9), allowNull: false, defaultValue: '#000000' },
//         font_family: { type: DataTypes.TEXT, allowNull: false, defaultValue: 'Arial' },
//         position: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
//         deleted_at: { type: DataTypes.DATE }
//     }, {
//         tableName: 'einvite_field',
//         underscored: true,
//         timestamps: false,
//         paranoid: true,
//         deletedAt: 'deleted_at'
//     });

//     // -------- Associations --------
//     EinviteCard.hasMany(EinviteField, { foreignKey: 'card_id', as: 'fields', onDelete: 'CASCADE' });
//     EinviteField.belongsTo(EinviteCard, { foreignKey: 'card_id', as: 'card' });

//     // ✅ return both models as properties
//     return { EinviteCard, EinviteField };
// };
'use strict';

module.exports = (sequelize, DataTypes) => {
    const Einvite = sequelize.define('Einvite', {
        name: { type: DataTypes.TEXT, allowNull: false },
        card_type: { type: DataTypes.TEXT, allowNull: false, defaultValue: 'Wedding E-Invitations' },
        thumbnail_url: DataTypes.TEXT,
        background_url: DataTypes.TEXT,
        label: { type: DataTypes.TEXT, allowNull: false },
        default_text: { type: DataTypes.TEXT, allowNull: false },
        x: { type: DataTypes.INTEGER, allowNull: false },
        y: { type: DataTypes.INTEGER, allowNull: false },
        font_size: { type: DataTypes.INTEGER, allowNull: false },
        color: { type: DataTypes.STRING(9), allowNull: false, defaultValue: '#000000' },
        font_family: { type: DataTypes.TEXT, allowNull: false, defaultValue: 'Arial' },
        position: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 }
    }, {
        tableName: 'einvite',
        underscored: true,
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: false
    });

    return Einvite;
};
