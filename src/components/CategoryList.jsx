import React from 'react'

function CategoryList(props) {
    return (
        <>
         
            <div className='flex flex-col justify-center items-center'>
                <div className='bg-white w-fit rounded-full p-6 '>
                    <img src={props.img} className='w-24 h-24 rounded-full  ' alt="" />
                </div>
                <p className='mt-5 text-base font-medium text-white max-w-[66px]'>{props.title}</p>
                </div>
          

        </>
    )
}

export default CategoryList
