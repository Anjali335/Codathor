// Job Model / Schema definition
class Job {
    constructor({ id, title, company, location, type = 'Full-time', stipend, requirements = [] }) {
        this.id = id;
        this.title = title;
        this.company = company;
        this.location = location;
        this.type = type;
        this.stipend = stipend;
        this.requirements = requirements;
    }
}

module.exports = Job;
