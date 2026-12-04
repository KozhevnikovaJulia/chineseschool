export type SubscriptionType = {
  title: string
  price: string
  discr: Array<string>
  img: string
}
export type TabType = {
  link: string
  tab: string
  isActive: boolean
}
export type TeacherType = {
  name: string
  discr: string
  img: string
  pathName: string
}
export type ProgramType = {
  title: string
  discr: Array<string>
}
export type ClassItem = { time: string; format: Array<string> }
type DayClasses = {
  monday: ClassItem[]
  tuesday: ClassItem[]
  wednesday: ClassItem[]
  thursday: ClassItem[]
  friday: ClassItem[]
  saturday: ClassItem[]
}
export type ScheduleItem = {
  teacher: string
  img: string
  levels: Array<string>
  age: Array<string>
  format: Array<string>
  classes: DayClasses
}
