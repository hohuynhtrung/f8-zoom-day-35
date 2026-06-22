import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalculator,
  faClipboardList,
  faAddressCard,
  faCartShopping,
  faCommentNodes,
  faCloudSun,
  faToggleOn,
} from "@fortawesome/free-solid-svg-icons";
import style from "./Home.module.scss";

export default function Home() {
  const features = [
    {
      path: "/counter",
      title: "Counter App",
      desc: "Ứng dụng đếm số tự động và tăng giảm đơn giản.",
      icon: <FontAwesomeIcon icon={faCalculator} />,
    },
    {
      path: "/todo",
      title: "Todo List App",
      desc: "Quản lý công việc hằng ngày, thêm, sửa, xóa task.",
      icon: <FontAwesomeIcon icon={faClipboardList} />,
    },
    {
      path: "/profile",
      title: "Profile Card",
      desc: "Thẻ thông tin cá nhân tùy biến giao diện.",
      icon: <FontAwesomeIcon icon={faAddressCard} />,
    },
    {
      path: "/products",
      title: "Product List",
      desc: "Danh sách sản phẩm, lọc và tìm kiếm mặt hàng.",
      icon: <FontAwesomeIcon icon={faCartShopping} />,
    },
    {
      path: "/comments",
      title: "Comment System",
      desc: "Hệ thống bình luận phân cấp và tương tác.",
      icon: <FontAwesomeIcon icon={faCommentNodes} />,
    },
    {
      path: "/weather",
      title: "Weather App",
      desc: "Xem dự báo thời tiết thời gian thực qua API.",
      icon: <FontAwesomeIcon icon={faCloudSun} />,
    },
    {
      path: "/buttons",
      title: "Button Components",
      desc: "Bộ sưu tập các mẫu Button tái sử dụng (Reuse).",
      icon: <FontAwesomeIcon icon={faToggleOn} />,
    },
  ];

  return (
    <div className={style["home-container"]}>
      <section className={style.hero}>
        <h1>Chào mừng đến với F8 React Day 35</h1>
      </section>
      <div className={style["grid-container"]}>
        {features.map((item) => (
          <NavLink to={item.path} key={item.path} className={style.card}>
            <div className={style["card-icon"]}>{item.icon}</div>
            <h3 className={style["card-title"]}>{item.title}</h3>
            <p className={style["card-desc"]}>{item.desc}</p>
            <span className={style["card-action"]}>Khám phá ngay &rarr;</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
}
