const server = require('./server.js')
const PORT = parseInt(process.env.PORT || 8010)
server(PORT)