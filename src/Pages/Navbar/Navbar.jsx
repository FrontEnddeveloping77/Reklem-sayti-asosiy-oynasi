import React, { useState } from "react";
import "./Navbar.css";
import '../../index.css'
import logo from "../../Img/logo 1 (Traced) (1).png";

const Navbar = () => {
    let [nav, setnav] = useState(false)
    console.log(nav)

    return (
        <div className="body">
            <header className="navbar">
                <div className="nav-container">
                    <div className="nav-left">
                        <img src={logo} alt="logo" />
                    </div>
                    <nav className="nav-center">
                        <ul>
                            <li>О компании</li>
                            <li>Каталог</li>
                            <li>Акции</li>
                            <li>Услуги</li>
                            <li>Контакты</li>
                            <li>
                                <i className="fa-solid fa-magnifying-glass"></i>
                            </li>
                        </ul>
                    </nav>
                    <div className="nav-right">
                        <i className="fa-regular fa-user"></i>
                        <i className="fa-solid fa-cart-shopping"></i>
                        <button className="constructor-btn">
                            Конструктор <i className="fa-solid fa-arrow-up-right-from-square"></i>
                        </button>
                        <button className="menu-btn" onClick={() => setnav(nav => !nav)} >
                            Меню <i class="fa-solid fa-bars"></i>
                        </button>
                    </div>

                    <div className="mobile-menu">
                        <i className="fa-solid fa-bars"></i>
                    </div>
                </div>
            </header>
            <div className={`ochilovchi ${nav && 'active'}`}>
                <div className="x" onClick={() => setnav(nav => !nav)}>
                    <i class="fa-solid fa-xmark-large"></i>
                </div>
                <ul>
                    <li>О компании</li>
                    <li>Каталог</li>
                    <li>Акции</li>
                    <li>Услуги</li>
                    <li>Контакты</li>
                </ul>
            </div>
            <div className="bottom-navbar">
                <i className="fa-regular fa-user"></i>
                <i className="fa-regular fa-cart-shopping"></i>
                <i class="fa-regular fa-phone"></i>
                <i onClick={() => setnav(nav => !nav)} className="fa-solid fa-bars"></i>
            </div>
        </div>
    );
};

export default Navbar;
