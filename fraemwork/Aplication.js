const http = require('http');
const EventEmitter = require('events');
module.exports = class Aplication {
    constructor() {
        this.emitter = new EventEmitter();
        this.server = this._createServer()
        this.middlwares = []
    }

    use(middleware) {
        this.middlwares.push(middleware)
    }

    listen(port, cb) {
        this.server.listen(port, cb);
    }

    addRouter(router) {
        Object.keys(router.endpoint).forEach((path) => {
            const endpoint = router.endpoint[path];
            Object.keys(endpoint).forEach((method) => {
                this.emitter.on(this._getRouteMask(path, method), (req, res) => {
                    const handler = endpoint[method];
                    handler(req, res);
                });
            })
        })
    }

    _createServer() {
        return http.createServer((req, res) => {
            let body = '';
            req.on('data', (chunk) => {
                body += chunk;
            })
            req.on('end', () => {
                if (body) {
                    req.body = JSON.parse(body);
                }
                this.middlwares.forEach(middleware => middleware(req, res))
                const emitted = this.emitter.emit(this._getRouteMask(/*req.url*/ req.pathname, req.method), req, res);
                if (!emitted) {
                    res.end('Not Found!');
                }
            })
        })
    }

    _getRouteMask(path, method) {
        return `[${path}]:[${method}]`
    }
}