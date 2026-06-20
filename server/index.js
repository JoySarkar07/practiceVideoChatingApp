const express = require('express');
const { Server } = require('socket.io');
const { createServer } = require('http');


const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {cors: true});

const emailToSocketIdMapping = new Map();
const socketIdToEmailMapping = new Map();


io.on('connection', socket=>{
    console.log("Socket connected with Id : ",socket.id);

    socket.on('join-room', data=>{
        console.log("join room with id : ", data.roomId);
        const { email, roomId } = data;
        emailToSocketIdMapping.set(email, socket.id);
        socketIdToEmailMapping.set(socket.id, email);
        socket.join(roomId);
        socket.emit('joined-room', { roomId })
        socket.broadcast.to(roomId).emit('user-joined', { email })
    })

    socket.on('call-user', data=>{
        const { email, offer } = data;
        const from = socketIdToEmailMapping.get(socket.id);
        const socketId = emailToSocketIdMapping.get(email);
        socket.to(socketId).emit('incomming-call', {from, offer});
    })

    socket.on('call-accepted', data=>{
        const { email, ans } = data;
        console.log(email);
        const socketId = emailToSocketIdMapping.get(email);
        socket.to(socketId).emit('call-accepted', { ans });
    })
})


httpServer.listen(3000, ()=>console.log('Server listring on http://localhost:3000'));