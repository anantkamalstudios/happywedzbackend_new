const db = require('./models');

async function seed() {
    try {
        // Sync database: drops tables and recreates them
        await db.sequelize.sync({ force: true });
        console.log('✅ Database synced successfully!');

        // ------------------ Seed Navbar ------------------
        await db.Navbar.bulkCreate([
            { title: 'Home', url: '/', status: 'active' },
            { title: 'About', url: '/about', status: 'active' },
            { title: 'Services', url: '/services', status: 'inactive' },
            { title: 'Contact', url: '/contact', status: 'active' },
        ]);
        console.log('✅ Navbar data seeded!');

        // ------------------ Seed Hero ------------------
        await db.Hero.create({
            title: 'Welcome to Our Site',
            subtitle: 'We create amazing experiences',
            image: '/images/hero1.jpg',
        });
        console.log('✅ Hero data seeded!');

        // ------------------ Seed FAQ ------------------
        await db.FAQ.bulkCreate([
            { question: 'What is this site?', answer: 'It is a demo site.', status: 'published' },
            { question: 'How do I contact you?', answer: 'Use the contact page.', status: 'draft' },
            { question: 'Can I contribute?', answer: 'Yes, you can join our team.', status: 'published' },
        ]);
        console.log('✅ FAQ data seeded!');

        console.log('🎉 Seeding completed successfully!');
        process.exit();
    } catch (error) {
        console.error('❌ Seeding error:', error);
        process.exit(1);
    }
}

seed();
