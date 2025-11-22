import React from "react";

const AboutUs = () => {
  const cards = [
    {
      title: "Interactive Courses",
      description:
        "Learn languages through structured courses with real-time feedback and progress tracking. Enhance your skills step by step and become fluent faster.",
      image: "https://www.prezentt.com/wp-content/uploads/2020/03/virtual-meeting-1024x682.jpeg",
    },
    {
      title: "Real-time Communication",
      description:
        "Connect with friends and language partners through instant messaging, voice calls, and video calls. Practice speaking naturally and stay engaged with your learning community.",
      image: "https://blog.zegocloud.com/wp-content/uploads/2022/12/shutterstock_2194370479.jpg",
    },
    {
      title: "Social Features & Notifications",
      description:
        "Send friend requests, receive notifications, and participate in a dynamic learning environment. Stay informed and motivated while enjoying a social learning experience.",
      image: "https://www.mindinventory.com/blog/wp-content/uploads/2022/10/push-notification-1024x512.jpg",
    }
  ];

  return (
    <div className="max-w-[1440px] mx-auto px-5 py-16">
      <h2 className="text-[40px] mb-8 uppercase font-bold text-center  text-[#3b25c1]">About Us</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-base-300 shadow-lg rounded-2xl p-6 hover:shadow-2xl transition-shadow duration-300"
          >
            <img
              src={card.image}
              alt={card.title}
              className="w-full rounded-[5px] object-cover mb-4 h-60"
            />
            <h3 className="text-2xl font-semibold mb-2 text-center">
              {card.title}
            </h3>
            <p className="text-gray-600 text-center">{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutUs;
