import React from "react"
import s from "./TeachersCard.module.css"
import { SubscriptionType } from "../../../../types/types"
import { MainButton } from "../../common/MainButton/MainButton"

type PropsType = {
  subscription: SubscriptionType
}

export const TeachersCard = React.memo(({ subscription }: PropsType) => {
  return (
    <div className={s.wrapper}>
      <div className={s.photos}>
        <div className={s.imgWrap}>
          <img className={s.img} src={subscription.img} alt={subscription.title}></img>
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

      <MainButton isDisabled={false} onClick={() => {}} title={"Попробовать"} />
    </div>
  )
})
