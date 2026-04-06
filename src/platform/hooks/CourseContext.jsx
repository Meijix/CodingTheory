import { createContext, useContext } from 'react'

const CourseContext = createContext(null)

export function CourseProvider({ value, children }) {
  return <CourseContext.Provider value={value}>{children}</CourseContext.Provider>
}

export function useCourse() {
  return useContext(CourseContext)
}
