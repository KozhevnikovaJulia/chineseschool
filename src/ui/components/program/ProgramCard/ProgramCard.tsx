import React from "react"
import s from "./ProgramCard.module.css"
import { ProgramType } from "../../../../types/types"

type PropsType = {
  program: ProgramType
}

export const ProgramCard = React.memo(({ program }: PropsType) => {
  return (
    <div className={s.wrapper}>
      <div className={s.info}>
        <div className={s.title}>{program.title}</div>

        <div style={{ textAlign: "start" }}>
          {program.discr.map((i, index) => {
            return <div key={index}>{i}</div>
          })}
        </div>
      </div>
    </div>
  )
})
