import { FaRobot, FaLanguage, FaLock } from "react-icons/fa";

function Features() {
  const features = [
    {
      icon: <FaRobot size={65} />,
      title: "AI Powered",
      desc: "Advanced AI understands complex medical terminology and converts it into simple language."
    },
    {
      icon: <FaLanguage size={65} />,
      title: "Multi Language",
      desc: "Translate medical reports into multiple languages instantly and accurately."
    },
    {
      icon: <FaLock size={65} />,
      title: "Secure & Private",
      desc: "Your medical reports are encrypted and handled with complete privacy."
    }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center mb-24 text-gray-800">
          Powerful Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">

          {features.map((feature, index) => (
            <div
              key={index}
              className="
              bg-gradient-to-br
              from-white
              to-blue-50
              p-14
              rounded-[40px]
              shadow-2xl
              min-h-[420px]
              flex
              flex-col
              justify-center
              hover:scale-105
              transition-all
              duration-300"
            >
              <div className="text-blue-600 mb-8">
                {feature.icon}
              </div>

              <h3 className="text-3xl font-bold mb-8 text-gray-800">
                {feature.title}
              </h3>

              <p className="text-lg text-gray-600 leading-9">
                {feature.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Features;