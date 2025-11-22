import React from "react";
import { useQuery } from "@tanstack/react-query";
import CourseCard from "../Global/CouseCard";

const TopCourses = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["courses"],
    queryFn: async () => {
      const res = await fetch("http://localhost:5000/api/courses");
      if (!res.ok) throw new Error("Network response was not ok");
      return res.json();
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error fetching courses</p>;

  const topCourses = data.slice(0, 6); // data is the array

  return (
    <div className="max-w-[1440px] mx-auto px-5 py-10">
      <h2 className="text-[40px] mb-8 uppercase font-bold text-center  text-[#3b25c1]">Top Courses</h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {topCourses.map((course) => (
          <CourseCard key={course._id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default TopCourses;
