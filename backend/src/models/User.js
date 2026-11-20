// User Model / Schema definition
class User {
    constructor({ id, name, email, password, role = 'user', createdAt = new Date() }) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
        this.createdAt = createdAt;
    }
}

module.exports = User;
