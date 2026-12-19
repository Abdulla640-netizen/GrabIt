import React from "react";
import "./CardPage.css";
import { useEffect, useState } from "react";
import { categories, products } from "../../App";
import ShopItemsList from "../ShopItemsList/ShopItemList";
import { tokenStorage } from "../../shared/auth/tokenStorage";
import { useSelector } from "react-redux";
import { HiMiniBriefcase } from "react-icons/hi2";
import { FaFire } from "react-icons/fa6";
import { RiDiscountPercentFill } from "react-icons/ri";
import { MdOutlinePayment } from "react-icons/md";
import { IoMdHeart } from "react-icons/io";
import { BiSolidTrash } from "react-icons/bi";
import { TiPlus } from "react-icons/ti";
import { FaMinus } from "react-icons/fa6";
import { LuCreditCard } from "react-icons/lu";
import { IoCard } from "react-icons/io5";

function CardPage() {
  const card = JSON.parse(localStorage.getItem("card"));

  console.log(card, "корзина");
  return (
    <div className="card-page">
      <div className="card-page-left">
        <div className="card-left-top">
          <div className=" card-left-left">
            <div className="card-left-top-fafire">
              {" "}
              <FaFire size={24} color="#f1117e" />
            </div>
            <div className="card-left-top-text">
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: "300",
                }}
              >
                Не упустите распродажу
              </div>
              <div
                style={{
                  color: "grey",
                  fontSize: "14px",
                  fontWeight: "300",
                }}
              >
                {" "}
                5 товаров скоро подоражают
              </div>
            </div>
          </div>
          <span className="card-left-right">Осталось 10 дней</span>
        </div>
        <div className="card-container">
          <div className="storeCard">
            <div className="storeCard-left">
              <img className="card-image" src={card[0].image} />
            </div>
            <div className="block-info">
              <div className="card-name">{card[0].name}</div>

              <div className="sale-payment">
                <span className="sale">
                  <RiDiscountPercentFill />
                  Распродажа
                </span>{" "}
                <span className="payment">
                  <MdOutlinePayment />
                  Постоплата
                </span>{" "}
              </div>
              <div className="btn-info"></div>
              <div className="buy">
                <div className="buy-icons">
                  <div className="buy-icons-IoMdHeart">
                    <IoMdHeart size={18} />
                  </div>

                  <div className="buy-icons-BiSolidTrash">
                    {" "}
                    <BiSolidTrash size={18} />
                  </div>
                </div>

                <button className="buy-btn">Купить</button>
              </div>
            </div>

            <div className="storeCard-middle">
              <p className="card-price">
                {card[0].price}₽
                <IoCard />
                {/* {cars[0].price} */}
              </p>
            </div>

            <div className="storeCard-right">
              <button className="btn-math">
                <FaMinus />
              </button>
              <span>1</span>
              <button className="btn-math">+</button>
            </div>
          </div>

          <div className="storeCard">
            <img className="card-image" src={card[0].image} />
            <h1 className="card-name">{card[0].name}</h1>
            <p className="card-price">{card[0].price}</p>
          </div>

          <div className="storeCard">
            <img className="card-image" src={card[0].image} />

            <h1 className="card-name">{card[0].name}</h1>

            <p className="card-price">{card[0].price}</p>
          </div>

          <div className="storeCard">
            <img className="card-image" src={card[0].image} />

            <h1 className="card-name">{card[0].name}</h1>

            <p className="card-price">{card[0].price}</p>
          </div>

          <div className="storeCard">
            <img className="card-image" src={card[0].image} />

            <h1 className="card-name">{card[0].name}</h1>

            <p className="card-price">{card[0].price}</p>
          </div>
        </div>
      </div>

      <div className="card-page-right">
        <div className="card-order">
          <div className="card-order-top">
            {" "}
            <button className="card-order-btn">Перейти к оформлению</button>
            <p>
              Доступные способы и время доставки можно выбрать при оформлении
              заказа
            </p>
          </div>
          <div className="card-order-card">
            <div className="card-order-card-subpart">
              <h2> Ваша корзина</h2>
              <span
                style={{
                  color: "grey",
                }}
              >
                5 товаров • 965 гр
              </span>
            </div>
            <div className="card-order-card-subpart">
              <span> Товары (5)</span>
              <span
                style={{
                  fontWeight: "bold",
                  fontSize: "16px",
                }}
              >
                18273 ₽
              </span>
            </div>
            <div className="card-order-card-subpart">
              <span> Скидка</span>
              <span
                style={{
                  color: "red",
                  fontWeight: "bold",
                  fontSize: "16px",
                }}
              >
                {" "}
                - 12989 ₽
              </span>
            </div>
            <span className="card-order-card-link"> Подробнее </span>
          </div>
          <div className="card-order-card">
            <div className="card-order-card-subpart">
              <h2> Итого</h2>
              <span
                style={{
                  color: "#00c451",
                  fontSize: "20px",
                  fontWeight: "bold",
                }}
              >
                5284 ₽
              </span>
            </div>
            <div className="card-order-card-subpart">
              <span
                style={{
                  color: "grey",
                  fontSize: "17px",
                  fontWeight: "300",
                }}
              >
                {" "}
                C банками
              </span>
            </div>
            <div className="card-order-card-subpart">
              <span
                style={{
                  color: "grey",
                  fontSize: "15px",
                  fontWeight: "300",
                }}
              >
                {" "}
                Другие способы оплаты
              </span>
              <span
                style={{
                  color: "grey",
                  fontSize: "16px",
                }}
              >
                {" "}
                6734 ₽
              </span>
            </div>
          </div>
        </div>
        <div className="legal-entity">
          <div className="legal-entity-icons">
            {" "}
            <HiMiniBriefcase size={24} />
          </div>
          <div className="legal-entity-text">
            Покупайте как юрлицо
            <span
              style={{
                color: "#001A3399",
                fontSize: "14px",
                fontWeight: "300",
              }}
            >
              Возврат НДС до 22% и отсрочка платежа
            </span>{" "}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardPage;
