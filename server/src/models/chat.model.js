import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  sender: {
    type: String,
    enum: ['user', 'bot'],
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  isError: {
    type: Boolean,
    default: false
  },
  metadata: {
    modelId: String,
    temperature: Number,
    topP: Number,
    topK: Number,
    maxTokens: Number,
    processingTime: Number
  }
});

const chatSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    default: function() {
      return `Chat ${new Date().toLocaleString()}`;
    }
  },
  messages: [messageSchema],
  modelConfig: {
    modelId: {
      type: String,
      required: true
    },
    modelType: {
      type: String,
      enum: ['local', 'gemini'],
      required: true
    },
    settings: {
      temperature: {
        type: Number,
        default: 0.7
      },
      topP: {
        type: Number,
        default: 0.95
      },
      topK: {
        type: Number,
        default: 40
      },
      maxOutputTokens: {
        type: Number,
        default: 8192
      },
      systemPrompt: String
    }
  },
  isArchived: {
    type: Boolean,
    default: false
  },
  lastMessageAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Update lastMessageAt when new messages are added
chatSchema.pre('save', function(next) {
  if (this.isModified('messages')) {
    this.lastMessageAt = Date.now();
  }
  next();
});

// Indexes for better query performance
chatSchema.index({ user: 1, lastMessageAt: -1 });
chatSchema.index({ user: 1, isArchived: 1 });

// Virtual for message count
chatSchema.virtual('messageCount').get(function() {
  return this.messages.length;
});

// Method to add a message
chatSchema.methods.addMessage = function(messageData) {
  this.messages.push(messageData);
  return this.save();
};

// Method to archive chat
chatSchema.methods.archive = function() {
  this.isArchived = true;
  return this.save();
};

// Method to update title
chatSchema.methods.updateTitle = function(newTitle) {
  this.title = newTitle;
  return this.save();
};

// Static method to get user's recent chats
chatSchema.statics.getRecentChats = function(userId, limit = 10) {
  return this.find({ user: userId, isArchived: false })
    .sort({ lastMessageAt: -1 })
    .limit(limit)
    .select('-messages')
    .exec();
};

export const Chat = mongoose.model('Chat', chatSchema); 