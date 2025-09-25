import React, { useEffect, useState } from "react";
import api from "../services/api";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import "../styles/Dashboard.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { LuSmilePlus } from "react-icons/lu";
import EmojiPicker from "emoji-picker-react";

const Dashboard = ({ user }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [tags, setTags] = useState([]);
  const [activeTag, setActiveTag] = useState(null);
  const [activeMenu, setActiveMenu] = useState("today");
  const [showEmoji, setShowEmoji] = useState(false);
  const [emoji, setEmoji] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);

      const uniqueTags = [...new Set(res.data.flatMap((t) => t.tags || []).filter(Boolean))];

      setTags(uniqueTags);
    } catch (err) {
      console.error(err);
      toast.error("Could not fetch tasks");
    }
    setLoading(false);
  };

  const createTask = async (data) => {
    try {
      const taskPayload = {
        ...data,
        dueDate: selectedDate,
        emoji: emoji, 
      };

      const res = await api.post("/tasks", taskPayload);
      const newTask = res.data.color ? res.data : { ...res.data, color: data.color };

      setTasks((s) => [newTask, ...s]);

      newTask.tags?.forEach((t) => {
        if (t && !tags.includes(t)) {
          setTags((prev) => [...prev, t]);
        }
      });

      toast.success("Task added");
      setShowForm(false);
      setEmoji(""); 
    } catch (err) {
      toast.error("Failed to create task");
    }
  };

  const updateTask = async (id, update) => {
    try {
      const res = await api.put(`/tasks/${id}`, update);
      setTasks((s) => s.map((t) => (t._id === id ? res.data : t)));
      toast.info("Task updated");
    } catch (err) {
      toast.error("Failed to update");
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((s) => s.filter((t) => t._id !== id));
      toast.warn("Task deleted");
    } catch (err) {
      toast.error("Failed to delete");
    }
  };

 
  const formatDateLocal = (date) => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const todayStr = formatDateLocal(new Date());
  const selectedDateStr = formatDateLocal(selectedDate);

  let tasksForSelectedDate = tasks.filter(
    (task) => task.dueDate && formatDateLocal(task.dueDate) === selectedDateStr
  );

  const isToday = selectedDateStr === todayStr;

  if (activeTag) {
    tasksForSelectedDate = tasksForSelectedDate.filter((t) =>
      t.tags?.includes(activeTag)
    );
  }

  const getCountForTag = (tag) =>
    tasks.filter(
      (t) =>
        t.tags?.includes(tag) &&
        t.dueDate &&
        formatDateLocal(t.dueDate) === selectedDateStr
    ).length;

  const todayCount = tasks.filter(
    (t) => t.dueDate && formatDateLocal(t.dueDate) === todayStr
  ).length;

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="calendar-box">
          <Calendar
            value={selectedDate}
            onChange={(date) => {
              setSelectedDate(date);
              setActiveMenu("calendar");
              setActiveTag(null);
              setShowForm(false);
            }}
          />
        </div>

        <div className="lists">
          <h4>Tasks</h4>
          <ul>
            <li
              className={activeMenu === "today" ? "active" : ""}
              onClick={() => {
                setActiveTag(null);
                setSelectedDate(new Date());
                setActiveMenu("today");
                setShowForm(false);
              }}
            >
              Today ({todayCount})
            </li>
          </ul>
        </div>

        <div className="lists">
          <h4>Lists</h4>
          <ul>
            {tags.map((tag) => (
              <li
                key={tag}
                className={activeTag === tag ? "active" : ""}
                onClick={() => {
                  setActiveTag(tag);
                  setActiveMenu("lists");
                  setShowForm(false);
                }}
              >
                {tag} ({getCountForTag(tag)})
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Main content */}
      <main className="main">
        <header className="main-header">
          <h2 className="task-heading">
            {showForm
              ? "New Task"
              : isToday
              ? "Today’s Tasks"
              : `${selectedDate.toDateString()} Tasks`}

           
            {showForm && (
              <span className="emoji-btn">
                <LuSmilePlus onClick={() => setShowEmoji(!showEmoji)} />
                {showEmoji && (
                  <div className="emoji-popup">
                    <EmojiPicker
                      onEmojiClick={(emojiData) => {
                        setEmoji(emojiData.emoji);
                        setShowEmoji(false);
                      }}
                    />
                  </div>
                )}
              </span>
            )}
          </h2>
        </header>

        <section className="task-area">
          {showForm ? (
            <div className="task-left">
             
              <TaskForm onCreate={createTask} defaultEmoji={emoji} />
            </div>
          ) : (
            <div className="task-right">
              {loading ? (
                <p>Loading tasks...</p>
              ) : (
                <TaskList
                  tasks={tasksForSelectedDate}
                  onUpdate={updateTask}
                  onDelete={deleteTask}
                />
              )}
            </div>
          )}
        </section>

        {!showForm && (
          <button className="fab-btn" onClick={() => setShowForm(true)}>
            +
          </button>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
