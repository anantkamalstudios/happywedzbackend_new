const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const Vendor = require("../models/Vendor"); // or User for user login

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/api/google-auth/google/callback"
},
    async (accessToken, refreshToken, profile, done) => {
        try {
            let user = await Vendor.findOne({ where: { email: profile.emails[0].value } });

            if (!user) {
                // Create new vendor
                user = await Vendor.create({
                    firstName: profile.name.givenName || "Google",
                    lastName: profile.name.familyName || "User",
                    email: profile.emails[0].value,
                    username: profile.displayName,
                    password: "GOOGLE_OAUTH",
                    isVerified: true
                });
            }

            done(null, user);
        } catch (err) {
            done(err, null);
        }
    }));

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
    const user = await Vendor.findByPk(id);
    done(null, user);
});
