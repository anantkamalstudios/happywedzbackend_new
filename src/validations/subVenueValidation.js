// const Joi = require("joi");

// const subVenueSchema = Joi.object({
//     status: Joi.string().valid("draft", "published", "archived").default("draft"),
//     venues_type: Joi.string()
//         .valid("venue", "photographer", "planner", "makeup", "caterer", "decor", "dj", "band", "transport", "invitation")
//         .required(),
//     name: Joi.string().required(),
//     slug: Joi.string().required(),

//     tagline: Joi.string().allow("", null),
//     subtitle: Joi.string().allow("", null),
//     description: Joi.string().allow("", null),

//     rating: Joi.number().min(0).max(5).optional(),
//     reviews_count: Joi.number().default(0),
//     badges: Joi.array().items(Joi.string()),

//     media: Joi.object().default({}),
//     contact: Joi.object().default({}),
//     location: Joi.object().default({}),

//     starting_price: Joi.number().optional(),
//     price_unit: Joi.string().optional(),
//     price_range: Joi.object().default({}),
//     currency: Joi.string().default("INR"),

//     deals: Joi.array().items(Joi.object()).default([]),
//     packages: Joi.array().items(Joi.object()).default([]),

//     capacity: Joi.object().default({}),
//     rooms: Joi.number().optional(),
//     car_parking: Joi.number().optional(),
//     hall_types: Joi.array().items(Joi.string()),
//     indoor_outdoor: Joi.string().valid("indoor", "outdoor", "both").allow(null),

//     services_offered: Joi.array().items(Joi.string()),
//     features: Joi.array().items(Joi.string()),
//     cuisines: Joi.array().items(Joi.string()),
//     specialties: Joi.array().items(Joi.string()),

//     // <<< ADD THESE FIELDS
//     alcohol_policy: Joi.string().allow("", null),
//     dj_policy: Joi.string().allow("", null),
//     catering_policy: Joi.string().allow("", null),
//     deco_policy: Joi.string().allow("", null),
//     // timing: Joi.string().allow("", null),
//     // equipment: Joi.string().allow("", null),
//     timing: Joi.alternatives().try(Joi.string(), Joi.array().items(Joi.string()), Joi.object()).allow(null),
//     equipment: Joi.alternatives().try(Joi.string(), Joi.array().items(Joi.string()), Joi.object()).allow(null),
//     tnc: Joi.string().allow("", null),

//     cancellation_policy: Joi.string().allow("", null),
//     refund_policy: Joi.string().allow("", null),
//     payment_terms: Joi.object().default({}),

//     blackout_dates: Joi.array().items(Joi.date()).default([]),
//     available_slots: Joi.array().items(Joi.object()).default([]),

//     primary_cta: Joi.string().valid("enquire", "call", "whatsapp", "book", "visit").allow(null),
//     cta_phone: Joi.string().allow("", null),
//     cta_url: Joi.string().uri().allow("", null),
//     auto_reply: Joi.string().allow("", null),

//     is_featured: Joi.boolean().default(false),
//     within_24hr_available: Joi.boolean().default(false),
//     is_feature_available: Joi.boolean().default(false),
//     sort_weight: Joi.number().default(0),
//     tags: Joi.array().items(Joi.string()),

//     owner_id: Joi.string().allow("", null),
//     notes: Joi.string().allow("", null),
// });

// module.exports = subVenueSchema;
const Joi = require("joi");

const subVenueSchema = Joi.object({
    name: Joi.string().required(),
    slug: Joi.string().required(),
    venues_type: Joi.string()
        .valid(
            "venue", "photographer", "planner", "makeup", "caterer",
            "decor", "dj", "band", "transport", "invitation"
        )
        .required(),
    status: Joi.string().valid("draft", "published", "archived").default("draft"),

    tagline: Joi.string().allow("", null),
    subtitle: Joi.string().allow("", null),
    description: Joi.string().allow("", null),

    rating: Joi.number().min(0).max(5),
    reviews_count: Joi.number(),
    badges: Joi.array().items(Joi.string()),

    media: Joi.object().default({}),
    contact: Joi.object().default({}),
    location: Joi.object().default({}),

    starting_price: Joi.number(),
    price_unit: Joi.string(),
    price_range: Joi.object().default({}),
    currency: Joi.string(),

    deals: Joi.array().items(Joi.object()),
    packages: Joi.array().items(Joi.object()),

    capacity: Joi.object().default({}),
    rooms: Joi.number(),
    car_parking: Joi.number(),
    hall_types: Joi.array().items(Joi.string()),
    indoor_outdoor: Joi.string().valid("indoor", "outdoor", "both"),

    services_offered: Joi.array().items(Joi.string()),
    features: Joi.array().items(Joi.string()),
    cuisines: Joi.array().items(Joi.string()),
    specialties: Joi.array().items(Joi.string()),

    alcohol_policy: Joi.string(),
    dj_policy: Joi.string(),
    catering_policy: Joi.string(),
    deco_policy: Joi.string(),
    timing: Joi.string(),
    equipment: Joi.string(),
    tnc: Joi.string(),

    cancellation_policy: Joi.string(),
    refund_policy: Joi.string(),
    payment_terms: Joi.object().default({}),

    blackout_dates: Joi.array().items(Joi.date()),
    available_slots: Joi.array().items(Joi.object()),

    primary_cta: Joi.string(),
    cta_phone: Joi.string(),
    cta_url: Joi.string().uri(),
    auto_reply: Joi.string(),

    is_featured: Joi.boolean(),
    within_24hr_available: Joi.boolean(),
    is_feature_available: Joi.boolean(),
    sort_weight: Joi.number(),
    tags: Joi.array().items(Joi.string()),

    owner_id: Joi.string(),
    notes: Joi.string(),
});

module.exports = subVenueSchema;
