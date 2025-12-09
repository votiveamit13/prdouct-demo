import React from 'react'
import { ChevronRight } from 'lucide-react';

function Heading(props) {
  return (
    <div className='flex justify-between border-b border-border border-t-0 border-r-0 border-l-0 relative after:content-[""] after:w-[290px] after:h-[3px]  after:bg-red after:absolute after:left-0 after:-bottom-0.5 after:rounded-full after:shadow-md pb-4 mb-12 items-center'>
      <h1 className='text-current text-2xl font-medium'>{props.title}</h1>
      <button className='flex text-base font-normal cursor-pointer'>View All<span> <ChevronRight className='text-red' /></span></button>
    </div>
  )
}

export default Heading
