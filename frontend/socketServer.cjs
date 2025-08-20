const http = require('http');
 
const server = http.createServer();

const io = require('socket.io')(server, {
  path: '/socketserver/socket.io',
  cors: {
    origin: '*',
  }
});

io.on('connection', (socket) => {
  socket.on("send_data",(arg)=>{
    io.emit("receive_data",arg)
  })
});


server.listen(3001, () => {
  console.log('Server started on port 3001');
});

