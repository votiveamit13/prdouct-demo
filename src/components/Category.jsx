import React from 'react'
import Heading from './Heading'
import CategoryList from './CategoryList'
import category from '../assets/category/category1.png'

function Category() {
  return (
    <>
    <div className='bg-bg-main py-24' >
    <div className='container mx-auto '>
    <div className='text-white '>
    <Heading title='Mobility Lift CATEGORIES' />
    </div>
    {/* <div className='mt-10 md:flex grid grid-cols-2 flex-wrap md:flex-nowrap gap-4 justify-between items-center'> */}
    <div className='grid lg:grid-cols-7 sm:grid-cols-3 grid-cols-1 gap-4'>
    <CategoryList img={category} title='Straight Stairlifts' />
    <CategoryList img={category} title='Straight Stairlifts' />
    <CategoryList img={category} title='Straight Stairlifts' />
    <CategoryList img={category} title='Straight Stairlifts' />
    <CategoryList img={category} title='Straight Stairlifts' />
    <CategoryList img={category} title='Straight Stairlifts' />
    <CategoryList img={category} title='Straight Stairlifts' />
    </div>
    </div>

    </div>
      
    </>
  )
}

export default Category
