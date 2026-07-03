import mongoose from "mongoose";

const statItemSchema = new mongoose.Schema({
  label: { type: String, required: true },
  value: { type: Number, required: true },
  suffix: { type: String, default: "" },
  decimals: { type: Number, default: 0 }
}, { _id: false });

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    first_name: { type: String, default: "" },
    title: { type: String, default: "" },
    roles: [{ type: String }],
    tagline: { type: String, default: "" },
    about: { type: String, default: "" },
    location: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    phone_raw: { type: String, default: "" },
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    address: { type: String, default: "" },
    initials: { type: String, default: "" },
    photo_url: { type: String, default: "" },
    resume_url: { type: String, default: "" },
    stats: [statItemSchema]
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

const Profile = mongoose.model("Profile", profileSchema);
export default Profile;
