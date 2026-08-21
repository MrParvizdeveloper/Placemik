import { Link } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
  return (
    <nav>
      <div className="navbar">
        <div className="navbar-logo">
          <img src="/3chiziq.png" alt="" />
        </div>

        <div className="place">
          <img src="/logo.png" alt="" />
        </div>
      </div>

      <div className="div-cont-all">
        <div className="div-top-cont">
          <div className="div-top">
            <p>Покупателям</p>
            <img src="/pastgichiziq.png" alt="" />
          </div>
          <div className="div-top">
            <p>Поставщикам</p>
            <img src="/pastgichiziq.png" alt="" />
          </div>
          <div className="div-top">
            <p>Частые вопросы</p>
          </div>
        </div>

        <div className="div-input">
          <div className="buttton">
            <h5>Везде</h5>
            <img src="/pastgichiziq.png" alt="" />{" "}
          </div>
          <input type="text" />
          <img src="/search.png" alt="" className="search" />
        </div>
      </div>

      <div className="div-right-part">
        <div className="div-language">
          <img src="/russia.png" alt="" />
          <p>Русский</p>
          <p>₽</p>
          <img src="/pastgichiziq.png" alt="" />
        </div>

        <div className="contscts">
          <div className="contact1">
            <img src="/odam.png" alt="" />
            <h3>Войти</h3>
          </div>
          <div className="contact1">
            <img src="/heart.png" alt="" />
            <h3>Избранное</h3>
          </div>
          <div className="contact1">
            <img src="/shop.png" alt="" />
            <h3>Корзина</h3>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
