import { FaUpload, FaRobot, FaFileMedical } from "react-icons/fa";

function HowItWorks() {
  const steps = [
    {
      icon: <FaUpload size={65} />,
      title: "Upload Report",
      desc: "Securely upload your medical report in PDF or image format with a simple drag-and-drop experience."
    },
    {
      icon: <FaRobot size={65} />,
      title: "AI Analysis",
      desc: "Our AI analyzes the report and converts complex medical terminology into easy-to-understand language."
    },
    {
      icon: <FaFileMedical size={65} />,
      title: "Get Insights",
      desc: "Receive simplified explanations and translations in your preferred language instantly."
    }
  ];

  return (
    <section className="py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-gray-800 mb-24">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">

          {steps.map((step, index) => (
            <div
              key={index}
              className="
              bg-white
              p-14
              rounded-[40px]
              shadow-2xl
              min-h-[430px]
              flex
              flex-col
              justify-center
              hover:scale-105
              transition-all
              duration-300"
            >
              <div className="text-blue-600 mb-8">
                {step.icon}
              </div>

              <h3 className="text-3xl font-bold text-gray-800 mb-8">
                {step.title}
              </h3>

              <p className="text-lg text-gray-600 leading-9">
                {step.desc}
              </p>

              <div className="mt-10 text-7xl font-bold text-blue-100">
                0{index + 1}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default HowItWorks;