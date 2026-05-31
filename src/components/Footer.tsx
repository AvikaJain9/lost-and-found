export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} School Lost & Found. All rights reserved.</p>
        <p className="footer-sub">Help us keep our campus organized.</p>
      </div>
    </footer>
  );
}
