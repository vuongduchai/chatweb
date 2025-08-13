const Message = require('../models/Message');

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('New client connected');

    socket.on('join', (userId) => {
      socket.join(userId);
    });

    socket.on('send_message', async (msg) => {
      const message = await Message.create(msg);
      const receiverRoom = msg.receiverId || msg.groupId;
      if (receiverRoom) {
        io.to(receiverRoom).emit('receive_message', message);
      }
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected');
    });
  });
};