function Button({ children, variant = "primary", onClick }) {
  const className =
    variant === "primary"
      ? "primary-btn"
      : "secondary-btn";

  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;