import React from "react"
import s from "./HomePage.module.css"
import { Carousel } from "../../components/common/Carousel/Carousel"
import page1 from "../../../assets/images/439.jpg"
import page2 from "../../../assets/images/91d67853a567ef5a806550e3cb4ca103_r_1000_1000.jpg"
import page3 from "../../../assets/images/avax.news_-1024x683.jpg"
import page4 from "../../../assets/images/cc389c2e-e73d-483f-b60c-3e3bde5ee53d.jpg"
import page5 from "../../../assets/images/kitay-1.jpg"
import page6 from "../../../assets/images/sakura-yaponiya.jpg"
import teacher1 from "../../../assets/images/teacher1.jpg"
import teacher2 from "../../../assets/images/teacher2.jpg"
import teacher3 from "../../../assets/images/teacher3.jpg"
import { Header } from "../../components/Header/Header"
import { SubscriptionCard } from "../../components/subscription/SubscriptionCard/SubscriptionCard"
import { Footer } from "../../components/Footer/Footer"
import { subscriptions, teachers, advantages } from "../../../assets/data/data"
import { AdvantagesCard } from "../../components/advantages/AdvantagesCard/AdvantagesCard"

type PropsType = {
  setIsFormOpen: (value: boolean) => void
}

export const HomePage = React.memo(({ setIsFormOpen }: PropsType) => {
  const data = [
    {
      icon: page1,
    },
    {
      icon: page2,
    },
    {
      icon: page3,
    },
    {
      icon: page4,
    },
    {
      icon: page5,
    },
    {
      icon: page6,
    },
  ]
  const flags: Record<string, string> = {
    teacher1,
    teacher2,
    teacher3,
  }
  return (
    <div className={s.wrapper}>
      <Header />
      <div className={s.contentWrapper}>
        <Carousel data={data} setIsFormOpen={setIsFormOpen} />
        <h1 className={s.bigTitle}>ПРЕИМУЩЕСТВА ШКОЛЫ</h1>

        <div className={s.advantages}>
          {advantages.slice(0, 3).map((i: any) => {
            return <AdvantagesCard advantage={i} />
          })}
        </div>
        <div className={s.advantages}>
          {advantages.slice(3, 6).map((i: any) => {
            return <AdvantagesCard advantage={i} />
          })}
        </div>

        <h1 className={s.bigTitle}>ПРОГРАММЫ КУРСОВ</h1>
        <div className={s.subscriptionsBlock}>
          {subscriptions.map((item: any) => {
            return <SubscriptionCard subscription={item} setIsFormOpen={setIsFormOpen} />
          })}
        </div>
        <h1 className={s.bigTitle}>ПРЕПОДАВАТЕЛИ</h1>
        <div className={s.photos}>
          {teachers.map(i => {
            return (
              <div className={s.imgWrap}>
                <img className={s.img} src={flags[i.img]} alt={i.name}></img>
                <div className={s.namePlate}>{i.name}</div>
              </div>
            )
          })}
        </div>
      </div>
      <Footer />
    </div>
  )
})
