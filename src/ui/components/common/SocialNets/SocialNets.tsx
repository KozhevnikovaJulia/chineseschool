import React, { useEffect, useState } from "react"
import s from "./SocialNets.module.css"
import { FaYoutube } from "react-icons/fa"
import { FaVk } from "react-icons/fa"
import { FaTelegramPlane } from "react-icons/fa"

export const SocialNets = React.memo(() => {
  return (
    <div className={s.icons}>
      <div className={s.iconWrap}>
        <FaYoutube size={30} className={s.icon} />
      </div>

      <div className={s.iconWrap}>
        <FaVk size={30} className={s.icon} />
      </div>

      <div className={s.iconWrap}>
        <FaTelegramPlane size={30} className={s.icon} />
      </div>
    </div>
  )
})
