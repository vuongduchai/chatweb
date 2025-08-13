import React, { useEffect, useState, useContext } from 'react';
import { Box, TextField, IconButton, Typography, Paper, List, ListItem } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import socket from '../services/socket';
import { AuthContext } from '../context/AuthContext';

const ChatRoom = () => {
  const { user } = useContext(AuthContext);
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([]);

  useEffect(() => {
    if (user) {
      socket.connect();
      socket.emit('join', user.user._id);
      socket.on('receive_message', (msg) => {
        setChat((prev) => [...prev, msg]);
      });
    }

    return () => {
      socket.disconnect();
    };
  }, [user]);

  const handleSend = () => {
    if (message.trim()) {
      const msg = {
        senderId: user.user._id,
        receiverId: null, // sử dụng cho chat nhóm sau
        groupId: null,
        content: message,
      };
      socket.emit('send_message', msg);
      setChat((prev) => [...prev, msg]);
      setMessage('');
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" gutterBottom>Realtime Chat</Typography>
      <Paper elevation={3} sx={{ height: 400, overflowY: 'auto', mb: 2, p: 2 }}>
        <List>
          {chat.map((msg, index) => (
            <ListItem key={index}>
              <strong>{msg.senderId === user.user._id ? 'You' : 'Them'}:</strong> {msg.content}
            </ListItem>
          ))}
        </List>
      </Paper>
      <Box display="flex">
        <TextField
          fullWidth
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <IconButton onClick={handleSend} color="primary">
          <SendIcon />
        </IconButton>
      </Box>
    </Box>
  );
};

export default ChatRoom;