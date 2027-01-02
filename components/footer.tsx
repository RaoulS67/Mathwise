import Link from "next/link";

export function Footer() {
  return (
    <div className="footer">
      <div className="footer-content">
        <div className="footer-line">
          <span>
            <span className="mw-icon mw-icon--location" aria-hidden="true"></span>{" "}
            Proudly serving Sydney’s North Shore community
          </span>
          <nav className="footer-social" aria-label="Social">
            <a
              href="https://www.instagram.com/mathwisetutoring/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <span className="mw-icon mw-icon--instagram" aria-hidden="true"></span>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61588597987958"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <span className="mw-icon mw-icon--facebook" aria-hidden="true"></span>
            </a>
          </nav>
        </div>
        <div className="footer-line">
          <span>© MathWise 2027. All Rights Reserved</span>
          <span>ABN 29 697 768 294</span>
          <Link href="/privacy" className="footer-privacy">
            Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  );
}
