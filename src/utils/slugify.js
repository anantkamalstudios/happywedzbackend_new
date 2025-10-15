module.exports = function slugify(input = '') {
    return String(input)
        .toLowerCase()
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')   // strip accents
        .replace(/[^a-z0-9]+/g, '-')       // non-alnum → hyphen
        .replace(/^-+|-+$/g, '')           // trim hyphens
        .substring(0, 120);
};
