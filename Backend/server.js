const http = require('http');
const app = require('./app'); 
const { initializeSocket } = require('./socket'); // Initialize Socket
const port = process.env.PORT || 3000;

const server = http.createServer(app);

initializeSocket(server);
console.log(process.env.MONGO_URI);

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);   
});