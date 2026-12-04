import React, { useEffect, useState } from "react"
import s from "./Footer.module.css"
import { FaYoutube } from "react-icons/fa"
import { FaVk } from "react-icons/fa"
import { FaTelegramPlane } from "react-icons/fa"
import { SocialNets } from "../common/SocialNets/SocialNets"
import { useNavigate } from "react-router-dom"

export const Footer = React.memo(() => {
  const navigate = useNavigate()
  const onClickLink = (link: string) => {
    navigate(link)
  }
  return (
    <div className={s.footer}>
      <div className={s.footerContent}>
        <div className={s.linksBlock}>
          <div className={s.titleLink}>Контакты</div>
          <div className={s.item}>Москва, Большой Саввинский пер., </div>

          <div className={s.item}>д. 12, стр. 8</div>
          <div className={s.item}>Телефон: 8-985-359-08-06</div>
          <div className={s.item}>Почта: k-perspectiva@yandex.ru</div>
          <div className={s.footerIcons}>
            <div className={s.footerIcon}>
              <FaYoutube size={30} className={s.icon} />
            </div>

            <div className={s.footerIcon}>
              <FaVk size={30} className={s.icon} />
            </div>

            <div className={s.footerIcon}>
              <FaTelegramPlane size={30} className={s.icon} />
            </div>
          </div>
        </div>

        <div className={s.linksBlock}>
          <div className={s.titleLink}>Курсы</div>
          <div
            className={s.link}
            onClick={() => {
              onClickLink("/for_kids")
            }}
          >
            Для детей
          </div>
          <div
            className={s.link}
            onClick={() => {
              onClickLink("/for_teenagers")
            }}
          >
            Для подростков
          </div>
          <div
            className={s.link}
            onClick={() => {
              onClickLink("/for_adult")
            }}
          >
            Для взростых
          </div>
          <div
            className={s.link}
            onClick={() => {
              onClickLink("/for_companies")
            }}
          >
            Корпоративный китайский
          </div>
        </div>

        <div className={s.linksBlock}>
          <div
            className={s.titleLink}
            onClick={() => {
              onClickLink("/")
            }}
          >
            О школе
          </div>
          <div
            className={s.link}
            onClick={() => {
              onClickLink("/")
            }}
          >
            Почему мы?
          </div>
          <div
            className={s.link}
            onClick={() => {
              onClickLink("/schedule")
            }}
          >
            Рассписание и цены
          </div>
          <div
            className={s.link}
            onClick={() => {
              onClickLink("/teachers")
            }}
          >
            Преподаватели
          </div>
          <div
            className={s.link}
            onClick={() => {
              onClickLink("/faq")
            }}
          >
            Частые вопросы
          </div>
        </div>

        <div className={s.linksBlock}>
          <div className={s.titleLink}> Информация</div>
          <div
            className={s.link}
            onClick={() => {
              onClickLink("/blog")
            }}
          >
            Блог
          </div>
          <div
            className={s.link}
            onClick={() => {
              onClickLink("/privacy_policy")
            }}
          >
            Политика конфиденциальности
          </div>
        </div>
      </div>
    </div>
  )
})
