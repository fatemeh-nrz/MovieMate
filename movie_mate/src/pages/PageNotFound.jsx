import React from 'react'
import my404NotFoundImg from '../aseets/404.jpg'
import useTitle from '../hooks/useTitle';
const PageNotFound = () => {

  useTitle("PageNotFound")
  return (
    <main>
      <div>
        <section className="flex flex-col justify-center px-2">
          <div className="flex flex-col items-center px-2 my-4">
            <p className="text-7xl text-gray-700 font-bold my-10">
              Oops!! PageNoteFound
            </p>
            <div className='max-w-lg'>
              <img className='rounded' src={my404NotFoundImg} alt='page not found image' />
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default PageNotFound
