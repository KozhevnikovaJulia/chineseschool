import React, { DetailedHTMLProps, InputHTMLAttributes } from "react"
import s from "./InputForm.module.css"

type DefaultInputPropsType = Omit<DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, "value" | "onChange" | "name" | "placeholder">

type InputTextPropsType = DefaultInputPropsType & {
  value: string | undefined
  onChange: React.ChangeEventHandler<HTMLInputElement>
  onBlur?: React.FocusEventHandler<HTMLInputElement>
  name: string
  widthInputText?: number | string
  heightInputText?: number | string
  placeholder?: string
  error?: string
  touched?: any
  type?: string
}
export const InputForm = React.memo(({ value, onChange, onBlur, name, widthInputText, placeholder, heightInputText, error, touched, type, ...restProps }: InputTextPropsType) => {
  return (
    <div style={{ position: "relative", width: widthInputText }}>
      <input type={type ?? "text"} name={name} onChange={onChange} onBlur={onBlur} className={touched && error ? s.inputError : s.input} value={value ?? ""} placeholder={placeholder} style={{ position: "relative", width: "100%" }} />

      {touched && error ? <div className={s.formError}> {error} </div> : null}
    </div>
  )
})
