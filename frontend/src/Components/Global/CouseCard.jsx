import React from "react";
import { FiClock } from "react-icons/fi";
import { HiOutlineCurrencyDollar } from "react-icons/hi";
import { MdOutlineArrowForward } from "react-icons/md";

const CourseCard = ({ course }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200">
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-46 object-cover"
      />

      <div className="p-5 space-y-3">
        <h3 className="text-xl font-semibold text-[#1447e6]">
          {course.title}
        </h3>

        <p className="text-gray-600 text-sm line-clamp-3">
          {course.description}
        </p>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-1  text-sm">
            <FiClock className="text-lg text-[#1447e6]" />
            <span>{course.duration}</span>
          </div>

          <div className="flex items-center gap-1 text-gray-500 text-sm">
            <HiOutlineCurrencyDollar className="text-xl text-[#1447e6]" />
            <span>{course.price}</span>
          </div>
        </div>

        <button className="w-full mt-3 py-2 bg-blue-600 text-white rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors duration-200">
          View Details <MdOutlineArrowForward className="text-lg" />
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
