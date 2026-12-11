import React from 'react'
import { useParams } from 'react-router-dom'
function CoursesDetail() {
  const { courseId } = useParams();
  return (
    <div>
      <h1>Course Details</h1>
      <p>Course ID: {courseId}</p>
    </div>
  )
}

export default CoursesDetail
