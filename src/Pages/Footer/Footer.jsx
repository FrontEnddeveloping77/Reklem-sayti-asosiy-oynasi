import React from "react";
import "./Footer.css";
import logo from "../../Img/logo 1 (Traced) (1).png"
import {
    FaInstagram,
    FaFacebookF,
    FaUser,
    FaYoutube,
    FaRegFileAlt 
} from "react-icons/fa";

const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="top">
                    <img src={logo} alt="" />
                    <ul>
                        <li>О компании</li>
                        <li>Портфолио</li>
                        <li>Вакансии</li>
                        <li>Диллерам</li>
                        <li>Гарантия</li>
                    </ul>
                    <ul>
                        <li>Контакты</li>
                        <li>Акции</li>
                        <li>Производство</li>
                        <li>Доставка и оплата</li>
                        <li>Обмен и возврат</li>
                    </ul>
                    <ul>
                        <li className="grayli">Услуги</li>
                        <li>Шелкография</li>
                        <li>Тампопечать</li>
                        <li>Гравировка</li>
                        <li>Печать на сумках</li>
                    </ul>
                    <ul>
                        <li></li>
                        <li>Гравировка</li>
                        <li>Тиснение</li>
                        <li>Клише</li>
                        <li>Полноцветная печать</li>
                    </ul>
                    <ul>
                        <li></li>
                        <li>Полимерная заливка</li>
                        <li>Услуги дизайнера</li>
                        <li>Запись на USB</li>
                    </ul>
                </div>
                <div className="bottom">
                    <ul>
                        <li className="grayli">Каталог</li>
                        <li>Аксессуары</li>
                        <li>Текстиль</li>
                    </ul>
                    <ul>
                        <li>Флеш-карты</li>
                        <li>Xiaomi</li>
                    </ul>
                    <ul>
                        <li>Умные Кружки</li>
                        <li>Внешник накопители</li>
                    </ul>
                    <ul>
                        <li>Канцелярия</li>
                        <li>Упаковка</li>
                    </ul>
                    <ul>
                        <li className="qizilli">Праздники</li>
                        <li>Остальные события</li>
                    </ul>
                </div>
            </div>
            <div className="bottom">
                <div className="bottom-container">
                    <div className="icons">
                        <div className="icon"><FaInstagram /></div>
                        <div className="icon"><FaFacebookF /></div>
                        <div className="icon"><FaYoutube /></div>
                    </div>
                    <div className="right">
                        <ul>
                            <li className="grayli">Москва</li>
                            <li>+7 (945) 133-16-28</li>
                        </ul>
                        <ul>
                            <li className="grayli">Улан-Удэ</li>
                            <li>+7 (925) 272-83-08</li>
                        </ul>
                        <ul>
                            <li className="greenli"><FaUser /> Личный кабинет</li>
                            <li>info@reklem.ru</li>
                        </ul>
                        <ul>
                            <li className="greenli"><FaRegFileAlt /> Обработка данных</li>
                            <li className="grayli">© Copyright 2021</li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
