import React from "react"
import s from "./SubscriptionCard.module.css"
import { SubscriptionType } from "../../../../types/types"
import { MainButton } from "../../common/MainButton/MainButton"
import img1 from "../../../../assets/images/img1.png"
import img2 from "../../../../assets/images/img2.jpg"
import img3 from "../../../../assets/images/img3.jpg"
import img4 from "../../../../assets/images/img4.jpg"

type PropsType = {
  subscription: SubscriptionType
  setIsFormOpen: (value: boolean) => void
}

export const SubscriptionCard = React.memo(({ subscription, setIsFormOpen }: PropsType) => {
  const flags: Record<string, string> = {
    img1,
    img2,
    img3,
    img4,
  }
  return (
    <div className={s.wrapper}>
      <div className={s.photos}>
        <div className={s.imgWrap}>
          <img className={s.img} src={flags[subscription.img]} alt={subscription.title}></img>
        </div>
      </div>

      <div className={s.info}>
        <div className={s.title}>{subscription.title}</div>
        <div className={s.title}> {subscription.price}</div>

        <ul style={{ textAlign: "start" }}>
          {subscription.discr.map((i, index) => {
            return <li key={index}>{i}</li>
          })}
        </ul>
      </div>

      <MainButton
        isDisabled={false}
        onClick={() => {
          setIsFormOpen(true)
        }}
        title={"Попробовать"}
      />
    </div>
  )
})
