import React, { useState, useEffect } from "react";
import { FaCheck } from "react-icons/fa";
import "../styles/TaskForm.css";

const COLORS = [
  "#C8FACC", "#C58AF0", "#FACC8A", "#A6F7F9", "#F9F78A",
  "#32F75D", "#72F9E0", "#6B8AF9", "#B58AF9", "#F98AF7",
  "#C97286", "#FF2B2B", "#F1EAEA"
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const TaskForm = ({ onCreate, defaultEmoji }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState(COLORS[0]);
  const [repeat, setRepeat] = useState("daily");
  const [tags, setTags] = useState(["Daily Routine", "Study Routine"]);
  const [selectedTag, setSelectedTag] = useState("");
  const [activeDays, setActiveDays] = useState([]);
  const [emoji, setEmoji] = useState(defaultEmoji || "");

 
  useEffect(() => {
    setEmoji(defaultEmoji || "");
  }, [defaultEmoji]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;

    onCreate({
      id: Date.now(),
      title: `${emoji ? emoji + " " : ""}${title}`,
      description,
      color,
      repeat,
      tags: selectedTag?[selectedTag] :[],
      activeDays,
      completed: false,
    });

    // Reset form
    setTitle("");
    setDescription("");
    setColor(COLORS[0]);
    setRepeat("daily");
    setSelectedTag("Daily Routine");
    setActiveDays([]);
    setEmoji(defaultEmoji || "");
  };

  const handleAddTag = () => {
    const newTag = prompt("Enter new tag:");
    if (newTag && !tags.includes(newTag)) {
      const index = tags.indexOf("Study Routine");
      const newTags = [...tags];
      newTags.splice(index, 0, newTag);
      setTags(newTags);
      setSelectedTag(newTag);
    }
  };

  const toggleDay = (day) => {
    setActiveDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  return (
    <>
      <form className="task-form" onSubmit={handleSubmit}>
       
        <input
          type="text"
          placeholder="Name your new task"
          value={`${emoji ? emoji + " " : ""}${title}`}
          onChange={(e) => {
            const input = e.target.value.replace(emoji, "").trim();
            setTitle(input);
          }}
          className="task-input"
        />

        <input
          type="text"
          placeholder="Describe your new task"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="task-input"
        />

        {/*Color Picker */}
        <div className="color-section">
          <label className="color-label">Card Color</label>
          <div className="color-picker">
            {COLORS.map((c) => (
              <span
                key={c}
                className={`color-dot ${color === c ? "selected" : ""}`}
                style={{ backgroundColor: c }}
                onClick={() => setColor(c)}
              ></span>
            ))}
          </div>
        </div>

        {/*Repeat Section */}
        <div className="repeat-tag-container">
          <div className="repeat-section">
            <label className="cycle-label">Set a cycle for your task</label>
            <hr className="divider" />

            {/* Tabs */}
            <div className="repeat-options">
              <button
                type="button"
                className={repeat === "daily" ? "active" : ""}
                onClick={() => setRepeat("daily")}
              >
                Daily
              </button>
              <button
                type="button"
                className={repeat === "weekly" ? "active" : ""}
                onClick={() => setRepeat("weekly")}
              >
                Weekly
              </button>
              <button
                type="button"
                className={repeat === "monthly" ? "active" : ""}
                onClick={() => setRepeat("monthly")}
              >
                Monthly
              </button>
            </div>

            <hr className="divider" />

            {/* Weekly Day Buttons */}
            {repeat === "weekly" && (
              <div className="weekday-buttons">
                {DAYS.map((day) => (
                  <button
                    key={day}
                    type="button"
                    className={activeDays.includes(day) ? "active" : ""}
                    onClick={() => toggleDay(day)}
                  >
                    {day}
                  </button>
                ))}
              </div>
            )}

            <hr className="divider" />

           
            <div className="repeat-row">
              <span>Repeat</span>
              <span className="repeat-option">Every {repeat} &gt;</span>
            </div>

            <hr className="divider" />
          </div>

         
          <div className="tags-section">
            <label className="tag-label">Set a tag for your task</label>
            <hr className="divider" />

            <div className="tags">
              {tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`tag-btn ${selectedTag === tag ? "active" : ""}`}
                  onClick={() => setSelectedTag(selectedTag === tag ? null :tag)}
                >
                  {tag}
                </button>
              ))}

              
              <button
                type="button"
                className="tag-btn"
                onClick={handleAddTag}
              >
                Add More +
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* ✅ Circular Tick Button */}
      <button className="tick-btn" onClick={handleSubmit}>
        <FaCheck />
      </button>
    </>
  );
};

export default TaskForm;
