export default class ErrorRepository {
    constructor() {
        this.errors = new Map();
    }

    fillRepository(errorsList) {
        errorsList.forEach(error => {
            this.errors.set(this.errors.size, error)
        });
    }

    initRepository() {
        const errorsList = [
            'type error',
            'num error',
            'scale error',
            'temp error',
        ];
        this.fillRepository(errorsList);
    }

    translate(code) {
        const err = this.errors.get(code);
        if (err == undefined) {
            return 'Unknown error'
        } else {
            return err
        }
    }
}
