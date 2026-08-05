import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    phone: String,
    company: String,
    websiteType: String,
    budget: String,
    timeline: String,
    message: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Project ||
  mongoose.model("Project", ProjectSchema);