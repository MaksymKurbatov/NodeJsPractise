module.exports = class Router {
    constructor() {
        this.endpoint = {}
    }

    request(method = 'GET', path, callback) {
        if (!this.endpoint[path]) {
            this.endpoint[path] = {}
        }

        const endpoint = this.endpoint[path];
        if (endpoint[method]) {
            throw new Error(`Method ${method}  по адоресу ${path} уже сущесвует`);
        }

        endpoint[method] = callback
    }

    get(path, callback) {
        this.request('GET', path, callback);
    }

    post(path, callback) {
        this.request('POST', path, callback);
    }

    put(path, callback) {
        this.request('PUT', path, callback);
    }

    delete(path, callback) {
        this.request('DELETE', path, callback);
    }
}