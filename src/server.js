const http = require('node:http');
const users = require('./mocks/users');

http.createServer(function(request, response) {
  if (request.url === '/users') {
    response.end(JSON.stringify(users));
  }
}).listen(3000);


