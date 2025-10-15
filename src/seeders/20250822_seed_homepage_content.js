// "use strict";

// module.exports = {
//     async up(queryInterface) {
//         const now = new Date();

//         await queryInterface.bulkInsert("heroes", [{
//             title: "Plan Your Perfect Wedding",
//             sub_title: "Find venues, vendors, and ideas—in one place",
//             description: "Search thousands of verified vendors and venues.",
//             images: "uploads/section1/hero.jpg",
//             cta_text: "Explore Vendors",
//             cta_link: "/vendors",
//             // data: { badge: "New", searchPlaceholders: ["Decor", "Catering", "Photography"] },
//             data: JSON.stringify({ badge: "New", searchPlaceholders: ["Decor", "Catering", "Photography"] }),

//             isDeleted: false,
//             created_at: now,
//             updated_at: now
//         }]);

//         await queryInterface.bulkInsert("RealWeddingPhotos", [{

//             image: "uploads/abouts/1.jpg",

//             isDeleted: false,
//             created_at: now, updated_at: now
//         }]);

//         await queryInterface.bulkInsert("categories", [
//             { name: "Venues", slug: "venues", icon: "hall", image: "uploads/cats/venues.jpg", description: "Banquet halls & resorts", data: {}, created_at: now, updated_at: now },
//             {
//                 name: "Photographers", slug: "photographers", icon: "camera", image: "uploads/cats/photographers.jpg", description: "Candid & Traditional",
//                 isDeleted: false,
//                 data: {}, created_at: now, updated_at: now
//             }
//         ]);

//         await queryInterface.bulkInsert("services", [
//             {
//                 title: "Full Wedding Planning", summary: "End-to-end planning", image: "uploads/services/plan.jpg",
//                 isDeleted: false,
//                 data: {}, created_at: now, updated_at: now
//             }
//         ]);

//         await queryInterface.bulkInsert("InspirationTeasers", [
//             {
//                 title: "DreamLens Studio", category: "Photographers", desc: "fhdgfehfef", image: "uploads/vendors/dreamlens.jpg",
//                 isDeleted: false,
//                 data: { reviews: 120 }, created_at: now, updated_at: now
//             }
//         ]);

//         await queryInterface.bulkInsert("cities", [
//             {
//                 name: "Pune", image: "uploads/cities/pune.jpg", listing_count: 540, isDeleted: false,
//                 data: {}, created_at: now, updated_at: now
//             },
//             {
//                 name: "Mumbai", image: "uploads/cities/mumbai.jpg", listing_count: 920, isDeleted: false,
//                 data: {}, created_at: now, updated_at: now
//             }
//         ]);

//         await queryInterface.bulkInsert("testimonials", [
//             {
//                 name: "Aarav & Siya", role: "Happy Couple", quote: "Flawless execution and wonderful vendors!", avatar: "uploads/testimonials/a1.jpg", rating: 5, isDeleted: false,
//                 data: {}, created_at: now, updated_at: now
//             }
//         ]);

//         await queryInterface.bulkInsert("stats", [
//             {
//                 label: "Vendors", value: 5000, suffix: "+", isDeleted: false,
//                 data: {}, created_at: now, updated_at: now
//             },
//             {
//                 label: "Weddings Planned", value: 12000, suffix: "+", isDeleted: false,
//                 data: {}, created_at: now, updated_at: now
//             }
//         ]);

//         await queryInterface.bulkInsert("popular_venues", [
//             {
//                 title: "Beach Ceremony", image: "uploads/gallery/1.jpg", city: "nashik", isDeleted: false,
//                 data: {}, created_at: now, updated_at: now
//             }
//         ]);

//         await queryInterface.bulkInsert("PlanPerfectDay", [
//             {
//                 title: "Budget Planner", img: "uploads/partners/b1.png", desc: "Effortlessly manage expenses with our elegant budget tracker", isDeleted: false,
//                 data: {}, created_at: now, updated_at: now
//             }
//         ]);

//         await queryInterface.bulkInsert("blogs", [
//             {
//                 title: "Top 10 Venue Decor Ideas", slug: "top-10-venue-decor-ideas", excerpt: "Inspiration for your big day", image: "uploads/blogs/b1.jpg", isDeleted: false,
//                 data: {}, created_at: now, updated_at: now
//             }
//         ]);

//         await queryInterface.bulkInsert("faqs", [
//             {
//                 question: "How do I contact a vendor?", answer: "Use the contact button on each listing page.",
//                 isDeleted: false,
//                 data: {}, created_at: now, updated_at: now
//             }
//         ]);

//     },

//     async down(queryInterface) {
//         await queryInterface.bulkDelete("faqs", null, {});
//         await queryInterface.bulkDelete("blogs", null, {});
//         await queryInterface.bulkDelete("PlanPerfectDay", null, {});
//         await queryInterface.bulkDelete("popular_venues", null, {});
//         await queryInterface.bulkDelete("stats", null, {});
//         await queryInterface.bulkDelete("testimonials", null, {});
//         await queryInterface.bulkDelete("cities", null, {});
//         await queryInterface.bulkDelete("InspirationTeasers", null, {});
//         await queryInterface.bulkDelete("services", null, {});
//         await queryInterface.bulkDelete("categories", null, {});
//         await queryInterface.bulkDelete("RealWeddingPhotos", null, {});
//         await queryInterface.bulkDelete("heroes", null, {});
//     }


// };
"use strict";
const bcrypt = require("bcrypt");
module.exports = {
    async up(queryInterface, Sequelize) {
        const now = new Date();
        await queryInterface.bulkDelete("Admins", { email: "gayatri@example.com" });

        await queryInterface.bulkInsert("Admins", [
            {
                name: "Gayatri",
                email: "gayatri@example.com",
                password: await bcrypt.hash("Admin@123", 10),
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        ]);
        // Heroes section
        await queryInterface.bulkInsert("heroes", [
            {
                title: "Plan Your Perfect Wedding",
                sub_title: "Find venues, vendors, and ideas—in one place",
                description: "Search thousands of verified vendors and venues.",
                images: "uploads/section1/hero.jpg",
                cta_text: "Explore Vendors",
                cta_link: "/vendors",
                data: JSON.stringify({ badge: "New", searchPlaceholders: ["Decor", "Catering", "Photography"] }),
                isDeleted: false,
                createdAt: now,
                updatedAt: now
            }
        ]);

        // Real Wedding Photos
        await queryInterface.bulkInsert("RealWeddingPhotos", [
            {
                image: "uploads/abouts/1.jpg",
                isDeleted: false,
                createdAt: now,
                updatedAt: now
            }
        ]);

        // Categories
        await queryInterface.bulkInsert("categories", [
            {
                name: "Venues",
                slug: "venues",
                icon: "hall",
                image: "uploads/cats/venues.jpg",
                description: "Banquet halls & resorts",
                data: JSON.stringify({}),
                isDeleted: false,
                createdAt: now,
                updatedAt: now
            },
            {
                name: "Photographers",
                slug: "photographers",
                icon: "camera",
                image: "uploads/cats/photographers.jpg",
                description: "Candid & Traditional",
                data: JSON.stringify({}),
                isDeleted: false,
                createdAt: now,
                updatedAt: now
            }
        ]);

        // Services
        await queryInterface.bulkInsert("services", [
            {
                title: "Full Wedding Planning",
                summary: "End-to-end planning",
                image: "uploads/services/plan.jpg",
                data: JSON.stringify({}),
                isDeleted: false,
                createdAt: now,
                updatedAt: now
            }
        ]);

        // Inspiration Teasers
        await queryInterface.bulkInsert("InspirationTeasers", [
            {
                title: "DreamLens Studio",
                category: "Photographers",
                desc: "fhdgfehfef",
                image: "uploads/vendors/dreamlens.jpg",
                data: JSON.stringify({ reviews: 120 }),
                isDeleted: false,
                createdAt: now,
                updatedAt: now
            }
        ]);

        // Cities
        await queryInterface.bulkInsert("cities", [
            {
                name: "Pune",
                image: "uploads/cities/pune.jpg",
                listing_count: 540,
                data: JSON.stringify({}),
                isDeleted: false,
                createdAt: now,
                updatedAt: now
            },
            {
                name: "Mumbai",
                image: "uploads/cities/mumbai.jpg",
                listing_count: 920,
                data: JSON.stringify({}),
                isDeleted: false,
                createdAt: now,
                updatedAt: now
            }
        ]);

        // Testimonials
        await queryInterface.bulkInsert("testimonials", [
            {
                name: "Aarav & Siya",
                role: "Happy Couple",
                quote: "Flawless execution and wonderful vendors!",
                avatar: "uploads/testimonials/a1.jpg",
                rating: 5,
                data: JSON.stringify({}),
                isDeleted: false,
                createdAt: now,
                updatedAt: now
            }
        ]);

        // Stats
        await queryInterface.bulkInsert("stats", [
            {
                label: "Vendors",
                value: 5000,
                suffix: "+",
                data: JSON.stringify({}),
                isDeleted: false,
                createdAt: now,
                updatedAt: now
            },
            {
                label: "Weddings Planned",
                value: 12000,
                suffix: "+",
                data: JSON.stringify({}),
                isDeleted: false,
                createdAt: now,
                updatedAt: now
            }
        ]);

        // Popular Venues
        await queryInterface.bulkInsert("popular_venues", [
            {
                title: "Beach Ceremony",
                image: "uploads/gallery/1.jpg",
                city: "nashik",
                data: JSON.stringify({}),
                isDeleted: false,
                createdAt: now,
                updatedAt: now
            }
        ]);

        // Plan Perfect Day
        await queryInterface.bulkInsert("PlanPerfectDay", [
            {
                title: "Budget Planner",
                img: "uploads/partners/b1.png",
                desc: "Effortlessly manage expenses with our elegant budget tracker",
                data: JSON.stringify({}),
                isDeleted: false,
                createdAt: now,
                updatedAt: now
            }
        ]);

        // Blogs
        await queryInterface.bulkInsert("blogs", [
            {
                title: "Top 10 Venue Decor Ideas",
                slug: "top-10-venue-decor-ideas",
                excerpt: "Inspiration for your big day",
                image: "uploads/blogs/b1.jpg",
                data: JSON.stringify({}),
                isDeleted: false,
                createdAt: now,
                updatedAt: now
            }
        ]);

        // FAQs
        await queryInterface.bulkInsert("faqs", [
            {
                question: "How do I contact a vendor?",
                answer: "Use the contact button on each listing page.",
                data: JSON.stringify({}),
                isDeleted: false,
                createdAt: now,
                updatedAt: now
            }
        ]);
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete("faqs", null, {});
        await queryInterface.bulkDelete("blogs", null, {});
        await queryInterface.bulkDelete("PlanPerfectDay", null, {});
        await queryInterface.bulkDelete("popular_venues", null, {});
        await queryInterface.bulkDelete("stats", null, {});
        await queryInterface.bulkDelete("testimonials", null, {});
        await queryInterface.bulkDelete("cities", null, {});
        await queryInterface.bulkDelete("InspirationTeasers", null, {});
        await queryInterface.bulkDelete("services", null, {});
        await queryInterface.bulkDelete("categories", null, {});
        await queryInterface.bulkDelete("RealWeddingPhotos", null, {});
        await queryInterface.bulkDelete("heroes", null, {});
    }
};
