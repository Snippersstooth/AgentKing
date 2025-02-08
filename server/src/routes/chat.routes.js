import express from 'express';
import { z } from 'zod';
import { Chat } from '../models/chat.model.js';
import { AppError } from '../middleware/errorHandler.js';
import { logger } from '../utils/logger.js';

const router = express.Router();

// Input validation schemas
const messageSchema = z.object({
  text: z.string().min(1),
  metadata: z.object({}).passthrough().optional(),
});

const chatUpdateSchema = z.object({
  title: z.string().min(1).optional(),
  isArchived: z.boolean().optional(),
  modelConfig: z.object({}).passthrough().optional(),
});

// Get user's chats
router.get('/', async (req, res, next) => {
  try {
    const userId = req.user.id; // Assuming auth middleware sets req.user
    const { page = 1, limit = 10, archived } = req.query;

    const query = { user: userId };
    if (archived !== undefined) {
      query.isArchived = archived === 'true';
    }

    const chats = await Chat.find(query)
      .sort({ lastMessageAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .exec();

    const total = await Chat.countDocuments(query);

    res.status(200).json({
      status: 'success',
      data: {
        chats,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

// Get single chat
router.get('/:chatId', async (req, res, next) => {
  try {
    const chat = await Chat.findOne({
      _id: req.params.chatId,
      user: req.user.id
    });

    if (!chat) {
      throw new AppError('Chat not found', 404);
    }

    res.status(200).json({
      status: 'success',
      data: {
        chat
      }
    });
  } catch (error) {
    next(error);
  }
});

// Create new chat
router.post('/', async (req, res, next) => {
  try {
    const chat = new Chat({
      user: req.user.id,
      modelConfig: req.body.modelConfig
    });

    await chat.save();

    res.status(201).json({
      status: 'success',
      data: {
        chat
      }
    });
  } catch (error) {
    next(error);
  }
});

// Add message to chat
router.post('/:chatId/messages', async (req, res, next) => {
  try {
    const validatedData = messageSchema.parse(req.body);
    
    const chat = await Chat.findOne({
      _id: req.params.chatId,
      user: req.user.id
    });

    if (!chat) {
      throw new AppError('Chat not found', 404);
    }

    chat.messages.push({
      ...validatedData,
      sender: req.body.sender || 'user',
      timestamp: new Date()
    });

    await chat.save();

    res.status(201).json({
      status: 'success',
      data: {
        message: chat.messages[chat.messages.length - 1],
        chat
      }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      next(new AppError(error.errors[0].message, 400));
    } else {
      next(error);
    }
  }
});

// Update chat
router.patch('/:chatId', async (req, res, next) => {
  try {
    const validatedData = chatUpdateSchema.parse(req.body);
    
    const chat = await Chat.findOne({
      _id: req.params.chatId,
      user: req.user.id
    });

    if (!chat) {
      throw new AppError('Chat not found', 404);
    }

    // Update allowed fields
    Object.keys(validatedData).forEach(key => {
      chat[key] = validatedData[key];
    });

    await chat.save();

    res.status(200).json({
      status: 'success',
      data: {
        chat
      }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      next(new AppError(error.errors[0].message, 400));
    } else {
      next(error);
    }
  }
});

// Delete chat
router.delete('/:chatId', async (req, res, next) => {
  try {
    const chat = await Chat.findOneAndDelete({
      _id: req.params.chatId,
      user: req.user.id
    });

    if (!chat) {
      throw new AppError('Chat not found', 404);
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router; 