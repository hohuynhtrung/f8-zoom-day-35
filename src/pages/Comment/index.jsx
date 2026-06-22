import { data } from "react-router-dom";
import style from "./Comment.module.scss";
import React, { use, useState } from "react";

export default function Comment() {
  const [comments, setComments] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    body: "",
  });

  React.useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments?postId=1")
      .then((response) => response.json())
      .then((data) => {
        const fakeTimeComment = data.map((item, index) => {
          const hoursAgo = (index + 1) * 5;
          return {
            ...item,
            time:
              hoursAgo > 24
                ? `${Math.floor(hoursAgo / 24)} day ago`
                : `${hoursAgo} hours ago`,
          };
        });
        setTimeout(() => {
          setComments(fakeTimeComment);
          setLoading(false);
        }, 1000);
      })
      .catch((error) => {
        console.error("Error all API:", error);
        setLoading(false);
      });
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.body.trim()
    ) {
      alert("Please fill in all the infomation!");
      return;
    }
    const newComment = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      body: formData.body,
      time: "just now",
    };

    setComments([newComment, ...comments]);
    setFormData({ name: "", email: "", body: "" });
  };

  return (
    <div className={style["comment-container"]}>
      <h1>Comment System</h1>
      <div className={style["comment-box"]}>
        <form className={style["comment-form"]} onSubmit={handleSubmit}>
          <div className={style["form-group"]}>
            <input
              type="text"
              name="name"
              placeholder="Your name ..."
              value={formData.name}
              onChange={handleInputChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Your email..."
              value={formData.email}
              onChange={handleInputChange}
            />
          </div>
          <textarea
            name="body"
            placeholder="Enter your comment here..."
            value={formData.body}
            onChange={handleInputChange}
          ></textarea>

          <button type="submit" className={style["submit-btn"]}>
            Send
          </button>
        </form>

        {loading ? (
          <div className="loading">Loading comments…</div>
        ) : (
          <div className={style["comment-list"]}>
            {comments.map((comment) => (
              <div className={style["comment-item"]} key={comment.id}>
                <img
                  className={style["avatar"]}
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(comment.name)}&background=random`}
                  alt={comment.name}
                />
                <div className={style["comment-content"]}>
                  <div className={style["comment-header"]}>
                    <span className={style["comment-name"]}>
                      {comment.name}
                    </span>
                    <span className={style["comment-time"]}>
                      {comment.time}
                    </span>
                  </div>
                  <span className={style["comment-email"]}>
                    {comment.email}
                  </span>
                  <span className={style["comment-body"]}>{comment.body}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
