import express from 'express';
import Message from '../models/Message.js';
import Room from '../models/Room.js';

const router = express.Router();

router.get('/room/:roomId', async (req, res) => {
  try {
    const { roomId } = req.params;
    const { limit = 50, skip = 0 } = req.query;

    const messages = await Message.find({ room: roomId })
      .populate('sender', 'username')
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    res.json(messages.reverse());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { content, roomId } = req.body;
    const userId = req.userId;

    const room = await Room.findById(roomId);
    if (!room || !room.members.includes(userId)) {
      return res.status(403).json({ error: 'Not a member of this room' });
    }

    const message = new Message({
      sender: userId,
      room: roomId,
      content,
    });

    await message.save();
    await message.populate('sender', 'username');

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:messageId', async (req, res) => {
  try {
    const { messageId } = req.params;
    const userId = req.userId;

    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }

    if (message.sender.toString() !== userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await Message.deleteOne({ _id: messageId });
    res.json({ message: 'Message deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
