import mongoose from 'mongoose';

const personalAccessTokenSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    name: { type: String, required: true, trim: true },
    prefix: { type: String, required: true, trim: true },
    tokenHash: { type: String, required: true, unique: true },
    lastUsedAt: { type: Date, default: null },
    revokedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

const PersonalAccessToken =
  mongoose.models.PersonalAccessToken || mongoose.model('PersonalAccessToken', personalAccessTokenSchema);

export default PersonalAccessToken;
