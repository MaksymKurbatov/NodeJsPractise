const fs = require('fs');
const path = require('path');

//fs.mkdirSync(path.resolve( __dirname, 'dir'))

console.log('START')

/*fs.mkdir(path.resolve( __dirname, 'dir'), (err) => {
    if (err){
        console.error(err);
      //  return
    };
    console.log('Папка создана')
})*/

/*fs.writeFile(path.resolve( __dirname, 'test.txt'), 'some text', (err) => {
    if (err){
      throw err;
    }
})
console.log('end')*/

const writeFileAsync = async (path, data) => {
    return new Promise((resolve, reject) =>
        fs.writeFile(path, data, (err) => {
            if (err) {
                return reject(err.message);
            }
            resolve()
        }))
}

const readFileAsync = async (path) => {
    return new Promise((resolve, reject) =>
        fs.readFile(path, {encoding: 'utf-8'}, (err, data) => {
            if (err) {
                return reject(err.message);
            }
            resolve(data)
        }))
}

writeFileAsync(path.join(__dirname, 'text.txt'), 'ffffffffff')
    .then(() => readFileAsync(path.resolve(__dirname, 'text.txt')))
    .then((data) => console.log(data))