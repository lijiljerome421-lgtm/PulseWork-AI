import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
const StudentDetails = ({name,email,age,course}) => {
  return (
    <div className='w-full max-w-sm'>
      <Card>
        <CardHeader className='pb-2'>
          <CardTitle className='text-sm font-semibold'>Student Information</CardTitle>
        </CardHeader>
        <CardContent className='text-xs flex flex-col gap-1 text-muted-foreground'>
          <p><span className='font-medium text-foreground'>Name:</span> {name}</p>
          <p><span className='font-medium text-foreground'>Email:</span> {email}</p>
          <p><span className='font-medium text-foreground'>Age:</span> {age}</p>
          <p><span className='font-medium text-foreground'>Course:</span> {course}</p>
        </CardContent>
      </Card>
    </div>
  )
}

export default StudentDetails