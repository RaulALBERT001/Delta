const http = require('http');


const server = http.createServer((request, response) => {
    response.statusCode = 200;  
    response.setHeader('Content-Type', 'application/json');

    response.end(JSON.stringify({
        message: 'Delta backend is running'
    }));

});


server.listen(3000, () =>{
    console.log("server  running at http://localhost:3000");
});




