import React, { useState } from "react";
import style from "./Profile.module.scss";

export default function Profile() {
  const [users, setUsers] = useState(null);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setTimeout(() => {
          setUsers(data);
          setLoading(false);
        }, 1000);
      })
      .catch((error) => {
        console.error("Error call API:", error);
        setLoading(false);
      });
  }, []);
  return (
    <div className={style["profile-container"]}>
      <h1>Profile Card</h1>
      {loading ? (
        <div className={style["loading"]}>Loading...</div>
      ) : (
        <div className={style["user-grid"]}>
          {users.map((user) => (
            <div className={style["profile-card"]} key={user.id}>
              <div className={style["card-header"]}>
                <h2>{user.name}</h2>
                <p>{user.username}</p>
              </div>
              <div className={style["card-body"]}>
                <div className={style["info-item"]}>
                  <span className={style["label"]}>Email:</span>
                  <span className={style["value"]}>{user.email}</span>
                </div>
                <div className={style["info-item"]}>
                  <span className={style["label"]}>Phone:</span>
                  <span className={style["value"]}>{user.phone}</span>
                </div>
                <div className={style["info-item"]}>
                  <span className={style["label"]}>Website:</span>
                  <span className={style["value"]}>{user.website}</span>
                </div>
                <div className={style["info-item"]}>
                  <span className={style["label"]}>Address:</span>
                  <span className={style["value"]}>
                    {user.address.street}, {user.address.city}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
