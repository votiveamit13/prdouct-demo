import React from 'react'
import { ArrowRight } from 'lucide-react';

function ButtonRounded(props) {
  return (
    <>
      <button type="submit" className='md:px-10 px-6 md:py-4 py-2 bg-red! rounded-full text-white cursor-pointer flex items-center gap-4 hover:bg-bg-main! transition-all duration-300'>{props.title}
         <ArrowRight size={16} />
      </button>
    </>
  )
}

export default ButtonRounded
