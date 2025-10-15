// import Joi from "joi";

// const subVenueSchema = Joi.object({
//     name: Joi.string().required(),
//     description: Joi.string().allow("", null),

//     deals: Joi.array().items(Joi.object()).default([]),
//     packages: Joi.array().items(Joi.object()).default([]),
//     capacity: Joi.object().default({}),
//     rooms: Joi.number().allow(null),
//     car_parking: Joi.number().allow(null),

//     hall_types: Joi.array().items(Joi.string()).default([]),
//     indoor_outdoor: Joi.string().valid("indoor", "outdoor", "both").allow(null),

//     alcohol_policy: Joi.string().valid("allowed", "not_allowed", "byob").allow(null),
//     dj_policy: Joi.string().valid("inhouse_only", "allowed", "not_allowed").allow(null),
//     catering_policy: Joi.string().valid("inhouse_only", "outside_allowed", "both").allow(null),
//     deco_policy: Joi.string().valid("inhouse_only", "outside_allowed", "both").allow(null),
//     timing: Joi.object().default({}),

//     services_offered: Joi.array().items(Joi.string()).default([]),
//     features: Joi.array().items(Joi.string()).default([]),
//     cuisines: Joi.array().items(Joi.string()).default([]),
//     specialties: Joi.array().items(Joi.string()).default([]),
//     equipment: Joi.array().items(Joi.string()).default([]),

//     cancellation_policy: Joi.string().allow("", null),
//     refund_policy: Joi.string().allow("", null),
//     payment_terms: Joi.object().default({}),
//     tnc: Joi.string().allow("", null),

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
//     tags: Joi.array().items(Joi.string()).default([]),

//     owner_id: Joi.string().allow("", null),
//     notes: Joi.string().allow("", null),
// });

// export default subVenueSchema;
