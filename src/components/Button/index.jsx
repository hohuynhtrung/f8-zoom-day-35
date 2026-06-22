import style from "./Button.module.scss";
import PropTypes from "prop-types";

export default function Button({
  primary,
  bordered,
  rounded,
  href,
  children,
  size = "medium",
  className = "",
  disabled,
  loading,
  onClick,
  ...passProps
}) {
  const Component = href ? "a" : "button";

  const props = {
    ...passProps,
    ...(href && { href }),
    ...(Component === "button" && disabled && { disabled: true }),
  };

  const handleOnClick = (e) => {
    if (disabled || loading) {
      e.preventDefault();
      return;
    }
    if (onClick) {
      onClick(e);
    }
  };

  const classes = [
    style.btn,
    style[size],
    primary && style.primary,
    bordered && style.bordered,
    rounded && style.rounded,
    disabled && style.disabled,
    loading && style.loading,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component className={classes} onClick={handleOnClick} {...props}>
      {loading && <div className={style.spinner}></div>}
      <span className={style["btn-content"]}>{children}</span>
    </Component>
  );
}

Button.propTypes = {
  primary: PropTypes.bool,
  bordered: PropTypes.bool,
  rounded: PropTypes.bool,
  href: PropTypes.string,
  children: PropTypes.node.isRequired,
  size: PropTypes.oneOf(["small", "medium", "large"]),
  className: PropTypes.string,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  onClick: PropTypes.func,
};
