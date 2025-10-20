import React from 'react'
import Navbar from '../Navbar/Navbar';
import './FirstWin.css';


const FirstWin = () => {
    return (
        <div className='FirstWin'>
            <Navbar />
            <div className="bottom">
                <div className="top">
                    <h1>Планируете сделать принт?
                        Вы пришли по адресу</h1>
                    <p>Reklem - только оптовая работа высокого качества с индивидуальным подходом. Работаем с 2008 года.</p>
                    <button>Перейти в каталог</button>
                </div>
            </div>
        </div>
    )
}

export default FirstWin
