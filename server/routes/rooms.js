import express from 'express';
import { body, validationResult } from 'express-validator';
import Room from '../models/Room.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const rooms = await Room.find({ isPrivate: false })
      .populate('creator', 'username')
      .populate('members', 'username');
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/my-rooms', async (req, res) => {
  try {
    const userId = req.userId;
    const rooms = await Room.find({ members: userId })
      .populate('creator', 'username')
      .populate('members', 'username');
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', [
  body('name').isLength({ min: 1 }).withMessage('Room name is required'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, description, isPrivate } = req.body;
    const userId = req.userId;

    let room = await Room.findOne({ name });
    if (room) {
      return res.status(400).json({ error: 'Room already exists' });
    }

    room = new Room({
      name,
      description,
      isPrivate: isPrivate || false,
      creator: userId,
      members: [userId],
    });

    await room.save();
    await room.populate('creator', 'username');
    await room.populate('members', 'username');

    res.status(201).json(room);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/:roomId/join', async (req, res) => {
  try {
    const { roomId } = req.params;
    const userId = req.userId;

    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    if (room.members.includes(userId)) {
      return res.status(400).json({ error: 'Already a member' });
    }

    room.members.push(userId);
    await room.save();
    await room.populate('creator', 'username');
    await room.populate('members', 'username');

    res.json(room);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/:roomId/leave', async (req, res) => {
  try {
    const { roomId } = req.params;
    const userId = req.userId;

    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    room.members = room.members.filter(memberId => memberId.toString() !== userId);
    await room.save();

    res.json({ message: 'Left room successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
