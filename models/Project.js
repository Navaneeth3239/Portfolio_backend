import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    subtitle: { type: String, default: "" },
    description: { type: String, default: "" },
    image_url: { type: String, default: "" },
    tech: [{ type: String }],
    features: [{ type: String }],
    github: { type: String, default: null },
    demo: { type: String, default: null },
    accent: { type: String, default: "from-blue-500 to-cyan-500" },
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

const Project = mongoose.model("Project", projectSchema);
export default Project;
