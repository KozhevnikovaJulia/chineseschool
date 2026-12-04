import React from "react"
import s from "./AdvantagesCard.module.css"
import { IoIosPeople } from "react-icons/io"
import { FaHeadphones, FaChalkboardTeacher } from "react-icons/fa"
import { MdPlayLesson, MdAccessTimeFilled } from "react-icons/md"
import { PiGlobeHemisphereEastBold } from "react-icons/pi"

type PropsType = {
  advantage: any
}

export const AdvantagesCard = React.memo(({ advantage }: PropsType) => {
  const findIcon = (title: string) => {
    if (title === "Понятные объяснения") {
      return <FaChalkboardTeacher size={60} className={s.icon} />
    } else if (title === "Живые диалоги") {
      return <IoIosPeople size={60} className={s.icon} />
    } else if (title === "Адаптивные программы") {
      return <MdPlayLesson size={60} className={s.icon} />
    } else if (title === "Погружение в культуру") {
      return <PiGlobeHemisphereEastBold size={60} className={s.icon} />
    } else if (title === "Гибкий график") {
      return <MdAccessTimeFilled size={60} className={s.icon} />
    } else {
      return <FaHeadphones size={60} className={s.icon} />
    }
  }
  return (
    <div className={s.wrapper}>
      {findIcon(advantage.title)}
      <div className={s.item}>
        <div className={s.title}>{advantage.title}</div>
        <div className={s.discr}>{advantage.discr}</div>
      </div>
    </div>
  )
})
