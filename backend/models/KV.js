import mongoose from "mongoose";

const kvSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    value: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export const KV = mongoose.models.KV || mongoose.model("KV", kvSchema);

