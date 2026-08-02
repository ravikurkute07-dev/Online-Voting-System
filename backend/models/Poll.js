import mongoose from 'mongoose';

const optionSchema = new mongoose.Schema({
  text: { type: String, required: true, trim: true },
  votes: { type: Number, default: 0 },
});

const pollSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  options: [optionSchema],
  isOpen: { type: Boolean, default: true },
  createdBy: { type: String, required: true },
  voters: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, {
  timestamps: true,
});

const Poll = mongoose.model('Poll', pollSchema);
export default Poll;
