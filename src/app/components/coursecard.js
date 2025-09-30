import React from 'react';

const data = [
  {
    "courseCode": "CS 1200",
    "title": "Introduction to Computer Science and Software Engineering",
    "description": "Overview of computer science and software engineering concepts.",
    "creditHours": 2
  }
];

const CourseCard = (props) => {
  return (
    <div className = "min-h-full">
      <div className = "bg-white mx-6 p-6 border border-black rounded-2xl">
        <h1 className = "text-blue-500 font-bold">
          {props.courseCode}
        </h1>
        <h2 className = "font-bold text-black">
          {props.title}
        </h2>
        <p className = "text-black">
          {props.description}
        </p>
        <p className = "text-green-400">
          {props.creditHours} Credit Hours
        </p>
      </div>
    </div>
  );
};

export default CourseCard;