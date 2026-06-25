function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-100 flex items-center">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-12">

        <div className="flex flex-col justify-center">
          <h1 className="text-6xl font-bold leading-tight text-gray-900">
            Smart Medical Report
            <span className="text-blue-600"> Translator</span>
          </h1>

          <p className="text-gray-600 mt-8 text-xl leading-8">
            Upload medical reports and instantly translate complex medical
            terminology into simple language using AI.
          </p>

          <div className="flex gap-5 mt-10">
            <button className="bg-blue-600 px-8 py-4 rounded-2xl text-white font-semibold shadow-lg hover:scale-105 transition">
              Upload Report
            </button>

            <button className="border border-blue-600 text-blue-600 px-8 py-4 rounded-2xl hover:bg-blue-50">
              Learn More
            </button>
          </div>
        </div>

        <div className="flex justify-center items-center">
          <div className="w-[400px] h-[400px] rounded-[50px] bg-white shadow-2xl backdrop-blur-lg flex items-center justify-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png"
              alt="medical"
              className="w-72"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;