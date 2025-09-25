import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  status: { 
    type: String, 
    enum: ["todo", "in-progress", "done"], 
    default: "todo" 
  },
  completed: { type: Boolean, default: false },   // 👈 optional
  color: { type: String, default: "#ffffff" },    // 👈 add this line
  tags: [String],
  repeat: { type: String, default: "daily" },
  activeDays: [String],
  createdAt: { type: Date, default: Date.now },
  dueDate: { type: Date },
});

const Task = mongoose.model("Task", TaskSchema);
export default Task;
