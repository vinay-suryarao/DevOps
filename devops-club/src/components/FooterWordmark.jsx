import "./FooterWordmark.css";

export default function FooterWordmark({ theme = "light" }) {
  return (
    <div
      className={`wordmark ${theme === "navy" ? "wordmark--navy" : ""}`}
      aria-label="APSIT DevOps Club"
    >
      <span className="wm-main">
        <span className="wm-dev">DEV</span>
        <span className="wm-ops">OPS</span>
      </span>
      <span className="wm-sub">
        <i /> <b>CLUB</b> <i />
      </span>
    </div>
  );
}
