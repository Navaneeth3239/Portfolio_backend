import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    org: { type: String, default: "" },
    date_text: { type: String, default: "" },
    category: { type: String, default: "Achievement" },
    image_url: { type: String, default: "" },
    sort_order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        return ret;
      }
    }
  }
);

const Certificate = mongoose.model("Certificate", certificateSchema);
export default Certificate;
