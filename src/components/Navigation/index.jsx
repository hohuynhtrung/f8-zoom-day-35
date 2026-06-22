// src/components/Navigation/index.jsx
import { NavLink } from "react-router-dom";
import style from "./Navigation.module.scss"; // Import dưới dạng một object 'style'

export default function Navigation() {
  const menuItems = [
    { path: "/", label: "Home" },
    { path: "/counter", label: "Counter App" },
    { path: "/todo", label: "Todo List App" },
    { path: "/profile", label: "Profile Card" },
    { path: "/products", label: "Products List" },
    { path: "/comments", label: "Comment System" },
    { path: "/weather", label: "Weather App" },
    { path: "/buttons", label: "Buttons" },
  ];
  return (
    <header className={style["main-header"]}>
      <div className={style["header-container"]}>
        <h2 className={style.logo}>F8-zoom-day-35</h2>
        <nav className={style.nav}>
          <ul>
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive
                      ? `${style["nav-link"]} ${style.active}`
                      : style["nav-link"]
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
