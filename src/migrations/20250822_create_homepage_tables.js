"use strict";

/**
 * Migration: Create Homepage Tables
 * ---------------------------------
 * This migration creates all the homepage-related tables in one file.
 * Tables:
 * - heroes
 * - abouts
 * - categories
 * - services
 * - vendor_cards
 * - cities
 * - testimonials
 * - stats
 * - gallery_images
 * - partners
 * - blogs
 * - faqs
 */

module.exports = {
    async up(queryInterface, Sequelize) {
        // Common fields for all tables
        const commonFields = {
            id: {
                type: Sequelize.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            data: {
                type: Sequelize.JSON, // flexible field for configs (badges, placeholders, etc.)
                allowNull: true,
            },
            createdAt: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.fn("NOW"),
            },
            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.fn("NOW"),
            },
        };

        // Heroes
        // await queryInterface.createTable("heroes", {
        //     ...commonFields,
        //     title: Sequelize.STRING,
        //     sub_title: Sequelize.STRING,
        //     description: Sequelize.TEXT,
        //     image: Sequelize.STRING,
        //     cta_text: Sequelize.STRING,
        //     cta_link: Sequelize.STRING,
        //     isDeleted: {
        //         type: Sequelize.BOOLEAN,
        //         allowNull: false,
        //         defaultValue: false,   // default to false
        //     }

        // });
        // module.exports = {
        //     async up(queryInterface, Sequelize) {
        //         await queryInterface.createTable("heroes", {
        //             id: {
        //                 type: Sequelize.INTEGER,
        //                 primaryKey: true,
        //                 autoIncrement: true,
        //                 allowNull: false,
        //             },

        //             title: {
        //                 type: Sequelize.STRING,
        //                 allowNull: false,
        //             },

        //             sub_title: {
        //                 type: Sequelize.STRING,
        //                 allowNull: true,
        //             },

        //             description: {
        //                 type: Sequelize.TEXT,
        //                 allowNull: true,
        //             },

        //             // 👇 Change single image → multiple images (array)
        //             images: {
        //                 type: Sequelize.ARRAY(Sequelize.STRING),
        //                 allowNull: false,
        //             },

        //             cta_text: {
        //                 type: Sequelize.STRING,
        //                 allowNull: true,
        //             },

        //             cta_link: {
        //                 type: Sequelize.STRING,
        //                 allowNull: true,
        //             },

        //             isDeleted: {
        //                 type: Sequelize.BOOLEAN,
        //                 allowNull: false,
        //                 defaultValue: false,
        //             },

        //             createdAt: {
        //                 type: Sequelize.DATE,
        //                 allowNull: false,
        //                 defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
        //             },

        //             updatedAt: {
        //                 type: Sequelize.DATE,
        //                 allowNull: false,
        //                 defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
        //             },
        //         });
        //     },

        //     async down(queryInterface, Sequelize) {
        //         await queryInterface.dropTable("heroes");
        //     },
        // };
        // Abouts


        // Categories




        // Vendor Cards
        await queryInterface.createTable("InspirationTeasers", {
            ...commonFields,
            title: Sequelize.STRING,
            category: Sequelize.STRING,
            desc: Sequelize.STRING,
            image: Sequelize.STRING,

            isDeleted: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: false,   // default to false
            }
        });



        // Testimonials


        // Stats


        // popular venues
        await queryInterface.createTable("popular_venues", {
            ...commonFields,
            title: Sequelize.STRING,
            image: Sequelize.STRING,
            city: Sequelize.STRING,
            isDeleted: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: false,   // default to false
            }
        });

        // Partners
        await queryInterface.createTable("PlanPerfectDay", {
            ...commonFields,
            title: Sequelize.STRING,
            img: Sequelize.STRING,
            desc: Sequelize.STRING,
            isDeleted: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: false,   // default to false
            }
        });

        // Blogs
        await queryInterface.createTable("blogs", {
            ...commonFields,
            title: Sequelize.STRING,
            slug: Sequelize.STRING,
            excerpt: Sequelize.TEXT,
            image: Sequelize.STRING,
            isDeleted: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: false,   // default to false
            }
        });

        // FAQs
        await queryInterface.createTable("faqs", {
            ...commonFields,
            question: Sequelize.STRING,
            answer: Sequelize.TEXT,
            isDeleted: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: false,   // default to false
            }
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable("faqs");
        await queryInterface.dropTable("blogs");
        await queryInterface.dropTable("PlanPerfectDay");
        await queryInterface.dropTable("popular_venues");
        await queryInterface.dropTable("stats");
        await queryInterface.dropTable("testimonials");
        await queryInterface.dropTable("cities");
        await queryInterface.dropTable("InspirationTeasers");
        await queryInterface.dropTable("services");
        await queryInterface.dropTable("categories");
        await queryInterface.dropTable("RealWeddingPhotos");
        await queryInterface.dropTable("heroes");
    },
};
