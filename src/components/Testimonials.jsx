import { FaStar } from "react-icons/fa";

function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Patient",
      review:
        "MedTranslate helped me understand my medical report in minutes. The explanations were simple and clear.",
      image: "https://i.pravatar.cc/150?img=1"
    },
    {
      name: "David Smith",
      role: "Doctor",
      review:
        "A wonderful platform for making medical information accessible to everyone.",
      image: "https://i.pravatar.cc/150?img=3"
    },
    {
      name: "Emily Brown",
      role: "Student",
      review:
        "The AI translations are incredibly accurate and easy to understand.",
      image: "https://i.pravatar.cc/150?img=5"
    }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-gray-800 mb-24">
          What People Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">

          {testimonials.map((user, index) => (
            <div
              key={index}
              className="
              bg-gradient-to-br
              from-white
              to-slate-50
              rounded-[40px]
              p-12
              shadow-2xl
              hover:scale-105
              transition-all
              duration-300"
            >
              <div className="flex gap-1 text-yellow-400 mb-6">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="text-lg text-gray-600 leading-9 mb-10">
                "{user.review}"
              </p>

              <div className="flex items-center gap-5">
                <img
                  src={user.image}
                  alt=""
                  className="w-16 h-16 rounded-full"
                />

                <div>
                  <h3 className="text-xl font-bold text-gray-800">
                    {user.name}
                  </h3>

                  <p className="text-gray-500">
                    {user.role}
                  </p>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Testimonials;