import React, { useState } from "react"
import s from "./SchedulePage.module.css"
import { Header } from "../../components/Header/Header"
import { Footer } from "../../components/Footer/Footer"
import { schedule } from "../../../assets/data/data"
import { MainButton } from "../../components/common/MainButton/MainButton"
import { ClassItem } from "../../../types/types"
import { Select } from "../../components/common/Select/Select"
import teacher1 from "../../../assets/images/teacher1.jpg"
import teacher2 from "../../../assets/images/teacher2.jpg"
import teacher3 from "../../../assets/images/teacher3.jpg"
import { useMediaQuery } from "../../../hooks/useMediaQuery"

export const SchedulePage = React.memo(() => {
  const [level, setLevel] = useState("Все уровни")
  const [age, setAge] = useState("Любой возраст")
  const [format, setFormat] = useState("Онлайн и офлайн")
  const [dayOfWeek, setDayOfWeek] = useState("Все дни")

  const isMobile = useMediaQuery("(max-width: 800px)")

  const flags: Record<string, string> = {
    teacher1,
    teacher2,
    teacher3,
  }

  const onClickReset = () => {
    setLevel("Все уровни")
    setAge("Любой возраст")
    setFormat("Онлайн и офлайн")
    setDayOfWeek("Все дни")
  }
  const onChangeLevel = (selectItem: string) => {
    setLevel(selectItem)
  }
  const onChangeAge = (selectItem: string) => {
    setAge(selectItem)
  }
  const onChangeFormat = (selectItem: string) => {
    setFormat(selectItem)
  }
  const onChangeDayOfWeek = (selectItem: string) => {
    setDayOfWeek(selectItem)
  }

  const filteredSchedule = schedule.filter(i => {
    const byLevel = level === "Все уровни" || i.levels.includes(level)
    const byAge = age === "Любой возраст" || i.age.includes(age)
    const byFormat = format === "Онлайн и офлайн" || i.format.includes(format)
    const dayKeyMap: Record<string, keyof typeof i.classes> = {
      Понедельник: "monday",
      Вторник: "tuesday",
      Среда: "wednesday",
      Четверг: "thursday",
      Пятница: "friday",
      Суббота: "saturday",
    }
    const byDay = dayOfWeek === "Все дни" || (dayKeyMap[dayOfWeek] && i.classes[dayKeyMap[dayOfWeek]].length > 0)

    return byLevel && byAge && byFormat && byDay
  })

  const renderDay = (classes: ClassItem[]) =>
    classes && classes.length > 0 ? (
      classes.map((it, idx) => (
        <div className={s.class} key={`${it.time}-${idx}`}>
          <span> {it.time}</span>
          <span>{it.format.map(i => i).join(" ")}</span>
        </div>
      ))
    ) : (
      <div className={s.slot} />
    )

  return (
    <div className={s.wrapper}>
      <Header />

      <div className={s.contentWrapper}>
        <h1 className={s.bigTitle}>РАССПИСАНИЕ И ЦЕНЫ</h1>

        <div className={s.text}>
          <p>На этой странице вы найдете полную информацию о расписании всех доступных занятий, а также детальное описание цен на различные типы курсов. Мы предлагаем гибкие варианты обучения, включая индивидуальные и групповые занятия, а также очные и онлайн-форматы. Все это для того, чтобы вы могли выбрать оптимальный вариант, соответствующий вашему расписанию и предпочтениям.</p>
          <p>Наша цель — сделать изучение китайского языка максимально доступным и эффективным для вас.</p>
        </div>

        <h1 className={s.bigTitle}>ОТКРЫТА ЗАПИСЬ НА ЗАНЯТИЯ</h1>

        <div className={s.selectsBlock}>
          <div className={s.selects}>
            <div className={s.selectWrap}>
              <div>Уровень</div>
              <Select name={"level"} value={level} onChange={onChangeLevel} items={["Все уровни", "С нуля", "HSK1", "HSK2", "HSK3", "HSK4"]} width={isMobile ? "100%" : "200px"} />
            </div>

            <div className={s.selectWrap}>
              <div>Возраст</div>
              <Select name={"age"} value={age} onChange={onChangeAge} items={["Любой возраст", "Дети", "Подростки", "Взрослые"]} width={isMobile ? "100%" : "200px"} />
            </div>
            <div className={s.selectWrap}>
              <div>Формат</div>
              <Select name={"format"} value={format} onChange={onChangeFormat} items={["Онлайн и офлайн", "Онлайн", "Офлайн"]} width={isMobile ? "100%" : "200px"} />
            </div>
            <div className={s.selectWrap}>
              <div>День недели</div>
              <Select name={"dayOfWeek"} value={dayOfWeek} onChange={onChangeDayOfWeek} items={["Все дни", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"]} width={isMobile ? "100%" : "200px"} />
            </div>

            <div className={s.selectWrap}>
              <MainButton isDisabled={false} onClick={onClickReset} title={"Сбросить"} width={isMobile ? "100%" : "200px"} />
            </div>
          </div>
        </div>

        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead className={s.thead}>
              <tr>
                <th className={s.th}>Преподаватель</th>
                <th className={s.th}>Понедельник</th>
                <th className={s.th}>Вторник</th>
                <th className={s.th}>Среда</th>
                <th className={s.th}>Четверг</th>
                <th className={s.th}>Пятница</th>
                <th className={s.th}>Суббота</th>
              </tr>
            </thead>
            <tbody>
              {filteredSchedule.map(i => {
                return (
                  <tr key={i.teacher}>
                    <td className={s.td}>
                      <div className={s.teacher}>
                        {i.teacher}
                        <div className={s.imgWrap}>
                          <img className={s.img} src={flags[i.img]} alt={"photo"}></img>
                        </div>
                      </div>
                    </td>
                    <td className={s.td}>{renderDay(i.classes["monday"])}</td>
                    <td className={s.td}>{renderDay(i.classes["tuesday"])}</td>
                    <td className={s.td}>{renderDay(i.classes["wednesday"])}</td>
                    <td className={s.td}>{renderDay(i.classes["thursday"])}</td>
                    <td className={s.td}>{renderDay(i.classes["friday"])}</td>
                    <td className={s.td}>{renderDay(i.classes["saturday"])}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </div>
  )
})
