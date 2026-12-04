import React, { useEffect, useRef } from "react"
import s from "./ApplicationForm.module.css"
import { MainButton } from "../../common/MainButton/MainButton"
import { Formik, FormikErrors } from "formik"
import { InputForm } from "../../common/InputForm/InputForm"

type PropsType = {
  setModalActive: (value: boolean) => void
}

export const ApplicationForm = React.memo(({ setModalActive }: PropsType) => {
  const cardRef = useRef<HTMLDivElement>(null)
  type FormValues = {
    userName: string
    userPhoneNumber: string
    userText: string
  }

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        setModalActive(false)
      }
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [setModalActive])

  const submitApplication = (userName: string, userPhoneNumber: string, userText: string) => {
    console.log(userName)
    console.log(userPhoneNumber)
    console.log(userText)
  }
  const phoneRegex = /^(\+7|7|8)?[\s\-()]*\d{3}[\s\-()]*\d{3}[\s\-()]*\d{2}[\s\-()]*\d{2}$/
  return (
    <div className={s.card} ref={cardRef}>
      <div className={s.titleBlock}>
        <h1 className={s.bigTitle}> Оставить заявку </h1>
      </div>

      <div className={s.content}>
        <Formik
          initialValues={{ userName: "", userPhoneNumber: "", userText: "" }}
          validate={values => {
            const errors: FormikErrors<FormValues> = {}

            if (!values.userName) {
              errors.userName = "Обязательное поле"
            }
            if (!values.userPhoneNumber) {
              errors.userPhoneNumber = "Обязательное поле"
            } else if (!phoneRegex.test(values.userPhoneNumber.replace(/\s/g, ""))) {
              errors.userPhoneNumber = "Некорректный номер телефона"
            }
            return errors
          }}
          onSubmit={(values, { resetForm }) => {
            submitApplication(values.userName, values.userPhoneNumber, values.userText)
            resetForm()
            setModalActive(false)
          }}
        >
          {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting }) => (
            <form onSubmit={handleSubmit} className={s.form}>
              <div className={s.inputs}>
                <InputForm value={values.userName} onChange={handleChange} onBlur={handleBlur} name={"userName"} widthInputText={"98.5%"} placeholder="Имя" type={"text"} error={errors.userName} touched={touched.userName} />
                <InputForm value={values.userPhoneNumber} onChange={handleChange} onBlur={handleBlur} name={"userPhoneNumber"} widthInputText={"98.5%"} placeholder="Телефон" type={"tel"} error={errors.userPhoneNumber} touched={touched.userPhoneNumber} />
                <InputForm value={values.userText} onChange={handleChange} onBlur={handleBlur} name={"userText"} widthInputText={"98.5%"} placeholder="Ваш вопрос" type={"text"} error={errors.userText} touched={touched.userText} />
              </div>

              <MainButton type={"submit"} isDisabled={errors.userName || errors.userPhoneNumber ? true : false} title={"Отправить"} />
            </form>
          )}
        </Formik>
      </div>
    </div>
  )
})
