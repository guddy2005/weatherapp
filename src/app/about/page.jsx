// app/about/page.jsx
const About = () => {
  return (
    <div className="min-h-screen text-white px-4 sm:px-8 lg:px-16 py-12 pb-40 ">
      {/* Page Title */}
      <h1 className="text-4xl sm:text-5xl font-extrabold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 drop-shadow-lg">
        About Skybae
      </h1>

      {/* Container for sections */}
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Section 1 */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20 hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-100 text-base sm:text-lg">
            Skybae aims to provide <strong>accurate and real-time weather forecasts</strong> at your fingertips. Our mission is to make weather data <strong>easy to understand and visually engaging</strong> for everyone.
          </p>
        </div>

        {/* Section 2 */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20 hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Our Features</h2>
          <p className="text-gray-100 text-base sm:text-lg">
            - <strong>Real-time weather updates</strong> for any city worldwide. <br/>
            - <strong>Dynamic weather cards</strong> that react to current weather conditions. <br/>
            - <strong>Glassy and modern UI</strong> with animated backgrounds and responsive design.
          </p>
        </div>

        {/* Section 3 */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20 hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">About the Team</h2>
          <p className="text-gray-100 text-base sm:text-lg">
            Skybae is built by passionate developers and designers who love <strong>creating interactive and visually stunning apps</strong>. Our focus is on <strong>user experience, performance, and innovation</strong>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
