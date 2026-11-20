// Competition Model / Schema definition
class Competition {
    constructor({ id, title, description, fee = 'Free', status = 'upcoming', timeRemaining, requirements = [], timeline = [] }) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.fee = fee;
        this.status = status;
        this.timeRemaining = timeRemaining;
        this.requirements = requirements;
        this.timeline = timeline;
    }
}

module.exports = Competition;
