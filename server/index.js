const express = require('express');
const { Server } = require('socket.io');
const { createServer } = require('http');


const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {cors: true});


io.on('connection', socket=>{
    console.log("Socket connected with Id : ",socket.id);

    socket.on('join-room', data=>{
        console.log("join room with id : ", data.roomId);
        const { email, roomId } = data;
        socket.join(roomId);
        socket.broadcast.to(roomId).emit('user-joined', { email })
    })
})


httpServer.listen(3000, ()=>console.log('Server listring on http://localhost:3000'));