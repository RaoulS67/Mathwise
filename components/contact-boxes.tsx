export function ContactBoxes({
  showTalkLine = false,
}: {
  showTalkLine?: boolean;
}) {
  return (
    <div className="contact-boxes">
      {showTalkLine ? (
        <div className="contact-item">
          <span className="mw-icon mw-icon--location" aria-hidden="true"></span>{" "}
          Prefer to talk it through? Call or email us.
        </div>
      ) : null}
      <div className="contact-item">
        <span className="mw-icon mw-icon--phone" aria-hidden="true"></span>{" "}
        <a href="tel:+61481414923">0481 414 923</a>
      </div>
      <div className="contact-item">
        <span className="mw-icon mw-icon--envelope" aria-hidden="true"></span>{" "}
        <a href="mailto:info@mathwise.com.au">info@mathwise.com.au</a>
      </div>
    </div>
  );
}
