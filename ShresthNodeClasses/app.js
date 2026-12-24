// path.resolve()

const hi = path.resolve(__filename)
console.log(hi)




// path.dirname()
// path.basename()
// path.extname()

const y = path.basename(__filename)
console.log('y:' , y)

const z = path.extname(__filename)
console.log("z:", z)

// path.parse()    :-  build a path object from a path string
// path.format()   :-   build a path string from a path object

console.log(__filname);

const pathObj = path.parse(__filename);
console.log("pathObj:", pathObj);

console.log("filename:", pathObj.name);
console.log("filename with ext:", pathObj.base);
console.log("file extension:", pathObj.ext);


const z = path.format(pathObj);
console.log("z :", z);
