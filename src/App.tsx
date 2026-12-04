import React, { useEffect, useState } from "react"
import "./App.css"
import { HomePage } from "./ui/pages/HomePage/HomePage"
import { СontactsPage } from "./ui/pages/ContactsPage/ContactsPage"
import { SchedulePage } from "./ui/pages/SchedulePage/SchedulePage"
import { TeachersPage } from "./ui/pages/TeachersPage/TeachersPage"
import { Navigate, Route, Routes } from "react-router-dom"
import { TeacherPage } from "./ui/pages/TeacherPage/TeacherPage"
import { ApplicationForm } from "./ui/components/Modals/ApplicationForm/ApplicationForm"
import { BlogPage } from "./ui/pages/BlogPage/BlogPage"
import { PrivacyPolicyPage } from "./ui/pages/PrivacyPolicy/PrivacyPolicyPage"
import { KidsPage } from "./ui/pages/KidsPage/KidsPage"
import { AdultPage } from "./ui/pages/AdultPage/AdultPage"
import { TeenagersPage } from "./ui/pages/TeenagersPage/TeenagersPage"
import { CompaniesPage } from "./ui/pages/CompaniesPage/CompaniesPage"
import { FaqPage } from "./ui/pages/FaqPage/FaqPage"
import { ArticlePage } from "./ui/pages/ArticlePage/ArticlePage"
import { ScrollToTop } from "./ui/components/common/ScrollToTop/ScrollToTop"

export const App = React.memo(() => {
  const [isFormOpen, setIsFormOpen] = useState(false)
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<HomePage setIsFormOpen={setIsFormOpen} />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/teachers" element={<TeachersPage />} />
        <Route path="/teacher/:name" element={<TeacherPage />} />
        <Route path="/contacts" element={<СontactsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/privacy_policy" element={<PrivacyPolicyPage />} />
        <Route path="/for_kids" element={<KidsPage />} />
        <Route path="/for_adult" element={<AdultPage />} />
        <Route path="/for_teenagers" element={<TeenagersPage />} />
        <Route path="/for_companies" element={<CompaniesPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/article" element={<ArticlePage setIsFormOpen={setIsFormOpen} />} />
        <Route path={"*"} element={<Navigate replace to="/" />} />
      </Routes>
      {isFormOpen && <ApplicationForm setModalActive={setIsFormOpen} />}
      <ScrollToTop />
    </div>
  )
})
