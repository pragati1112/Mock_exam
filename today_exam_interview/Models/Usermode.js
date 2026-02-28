
const userSchema = {
    username: String,
    email: String,
    password: String,
    status: Boolean,
    created_date: String,
    updated_date: String
};


const users = [];

module.exports = {
    userSchema,
    users
};
