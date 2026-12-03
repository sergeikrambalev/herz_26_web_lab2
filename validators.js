function isValidEmail(email) {
    if (typeof email !== 'string' && !(email instanceof String)) return false;
    const regex = /^[^\s@]+@([^\s@.]+\.)+[^\s@.]+$/;
    return regex.test(email);
}

function isValidPassword(password) {
    if (typeof password !== 'string' && !(password instanceof String)) return false;
    if (password.length < 8) return false;
    const hasLetter = /\p{L}/u.test(password); 
    const hasDigit = /\d/.test(password);
    return hasLetter && hasDigit;
}

function isValidAge(age) {
    if (age instanceof Number) {
        age = age.valueOf();
    }
    if (typeof age === 'bigint') {
        return age >= 14n && age <= 120n;
    }
    return Number.isInteger(age) && age >= 14 && age <= 120;
}

module.exports = { isValidAge, isValidEmail, isValidPassword };
