import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/autoplay'

const reviews = [
  { name: "Alice Johnson", rating: 5, feedback: "Lurnix has completely transformed the way I learn languages. Interactive and fun!" },
  { name: "Mark Wilson", rating: 4, feedback: "Great platform with clear lessons and practical exercises. Highly recommend!" },
  { name: "Sofia Lee", rating: 5, feedback: "The best language learning platform I’ve tried. Progress tracking is amazing." },
  { name: "David Kim", rating: 4, feedback: "Lessons are engaging and easy to follow. Perfect for busy schedules." },
  { name: "Emma Davis", rating: 5, feedback: "I love Lurnix! It makes learning languages simple and enjoyable." },
]

const CustomerReviewsSwiper = () => {
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-16">
      <h2 className="text-[40px] mb-8 uppercase font-bold text-center  text-[#3b25c1]">What Our Customers Say</h2>

  <div className='py-10 '>
         <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        autoplay={{ delay: 1000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        loop
      >
        {reviews.map((review, idx) => (
          <SwiperSlide key={idx}>
            <div className="bg-base-100 p-6 m-1 rounded-xl shadow-lg flex flex-col h-full">
              <div className="flex items-center mb-4">
                <div className="h-10 w-10 rounded-full bg-primary text-white flex items-center justify-center font-semibold">
                  {review.name[0]}
                </div>
                <div className="ml-3">
                  <h3 className="font-medium">{review.name}</h3>
                  <div className="text-yellow-400">
                    {"★".repeat(review.rating) + "☆".repeat(5 - review.rating)}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 flex-grow">{review.feedback}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
  </div>
    </div>
  )
}

export default CustomerReviewsSwiper
