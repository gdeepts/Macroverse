// AboutPage.jsx — Premium Landing + 3D + Illustrations (Option 1)

import { useNavigate } from "react-router-dom";

const AboutPage = () => {
  const navigate = useNavigate();

  const teamMembers = [
  {
    name: "Developer",
    img: "/team/developer1.jpg", 
    type: "image"
  },
  {
    name: "AI Engineer",
    icon: "🤖",
    type: "icon"
  },
  {
    name: "Designer",
    icon: "🎨",
    type: "icon"
  }
];


  return (
    <div className="min-h-screen bg-[#F5F7FA] dark:bg-slate-950 text-slate-900 dark:text-white transition-colors">

      {/* HEADER */}
      <header className="sticky top-0 z-20 bg-[#F5F7FA]/70 dark:bg-slate-950/70 backdrop-blur border-b border-slate-200/60 dark:border-slate-800 px-4 py-4 flex items-center gap-3">
        <button
          onClick={() => navigate("/dashboard")}
          className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 transition"
        >
          ←
        </button>
        <h1 className="text-xl font-bold">About NutriScan</h1>
      </header>

      <main className="max-w-4xl mx-auto px-4 pb-16 space-y-16">

        {/* HERO SECTION */}
        <section className="relative mt-10 text-center">
          {/* 3D blob glow */}
          <div className="absolute inset-0 -z-10 blur-3xl bg-gradient-to-br from-emerald-400/30 via-cyan-400/20 to-blue-400/20 rounded-full"></div>

          <div className="animate-fade-in">
            <div className="text-7xl mb-4 drop-shadow-xl">🥗</div>
            <h2 className="text-4xl font-bold mb-4">NutriScan</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
              AI-powered nutrition insights made simple, accurate, and lightning fast.
            </p>
          </div>
        </section>

        {/* WHAT IS NUTRISCAN */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200/60 dark:border-slate-800 p-8 flex flex-col sm:flex-row gap-8 items-center animate-slide-up">
          {/* Illustration */}
          <img
            src="https://assets.minepi.com/creative/live/Chef_3D.png"

            alt="Healthy Illustration"
            className="w-40 h-40 drop-shadow-lg"
          />

          <div>
            <h3 className="text-2xl font-bold mb-3">What is NutriScan?</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              NutriScan instantly analyzes your food using AI. Simply snap a photo, and we’ll identify the dish,
              estimate portion size, calculate calories, and break down macros — all within seconds.
            </p>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200/60 dark:border-slate-800 p-8 animate-slide-up">
          <h3 className="text-2xl font-bold mb-6 text-center">How NutriScan Works</h3>

          <div className="grid sm:grid-cols-3 gap-6 text-center">
            {[
              {
                icon: "📸",
                title: "1. Capture",
                desc: "Take a photo of your food using our built-in camera.",
              },
              {
                icon: "🤖",
                title: "2. Analyze",
                desc: "AI identifies the food and calculates nutritional values.",
              },
              {
                icon: "📊",
                title: "3. Track",
                desc: "Your daily calories & macros update instantly.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:scale-[1.03] transition-transform"
              >
                <div className="text-4xl mb-3">{step.icon}</div>
                <h4 className="text-lg font-semibold mb-1">{step.title}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* OUR STORY */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200/60 dark:border-slate-800 p-8 flex flex-col-reverse sm:flex-row gap-8 items-center animate-slide-up">
          
          <div>
            <h3 className="text-2xl font-bold mb-3">Our Story</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              NutriScan was created to solve a simple but universal problem:
              <span className="font-semibold"> eating healthy without guesswork.</span>
              We wanted to build a tool that makes nutrition effortless — something fast,
              accurate, beautifully designed, and empowering for everyday users.
            </p>
          </div>

          <img
            src="https://cdn3d.iconscout.com/3d/premium/thumb/chef-holding-food-3d-illustration-10868892.png"
            alt="Our Story"
            className="w-44 h-44 drop-shadow-xl"
          />
        </section>

        {/* TEAM */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200/60 dark:border-slate-800 p-8 animate-slide-up">
          <h3 className="text-2xl font-bold mb-6 text-center">Meet the Team</h3>

          <div className="flex flex-wrap justify-center gap-6">
  {teamMembers.map((member, idx) => (
    <div key={idx} className="text-center">

      {/* If type is image → show img */}
      {member.type === "image" ? (
        <img
          src={member.img}
          alt={member.name}
          className="w-20 h-20 rounded-full object-cover mx-auto mb-3 shadow-md border border-slate-300 dark:border-slate-700"
        />
      ) : (
        /* Else show the icon */
        <div className="w-20 h-20 bg-slate-200 dark:bg-slate-800 rounded-full mx-auto mb-3 flex items-center justify-center text-4xl">
          {member.icon}
        </div>
      )}

      <p className="font-semibold">{member.name}</p>
    </div>
  ))}
</div>
        </section>

        {/* SOCIAL MEDIA */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200/60 dark:border-slate-800 p-8 text-center animate-slide-up">
          <h3 className="text-2xl font-bold mb-4">Follow Us</h3>
          <p className="text-slate-600 dark:text-slate-300 mb-6">
            Stay updated with new features, releases and more.
          </p>

          <div className="flex justify-center gap-6 text-slate-700 dark:text-slate-300">
  
  {/* GitHub */}
  <a href="https://github.com/gdeepts" target="_blank" className="hover:text-emerald-600 transition">
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
  <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 008 10.94c.59.11.8-.26.8-.58v-2.02c-3.23.7-3.9-1.41-3.9-1.41-.54-1.37-1.33-1.73-1.33-1.73-1.09-.74.08-.73.08-.73 1.2.09 1.83 1.24 1.83 1.24 1.08 1.83 2.83 1.3 3.52 1 .11-.78.42-1.3.76-1.6-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.46-2.31 1.22-3.12-.12-.3-.53-1.51.12-3.15 0 0 1-.32 3.3 1.2a11.4 11.4 0 016 0c2.3-1.52 3.3-1.2 3.3-1.2.65 1.64.24 2.85.12 3.15.76.81 1.22 1.85 1.22 3.12 0 4.46-2.72 5.44-5.3 5.72.43.37.82 1.1.82 2.22v3.29c0 .33.21.71.81.59A11.5 11.5 0 0023.5 12C23.5 5.73 18.27.5 12 .5z"/>
</svg>

  </a>

  {/* Instagram */}
  <a href="https://instagram.com" target="_blank" className="hover:text-pink-500 transition">
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
  <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3h10zm-5 3.5A4.5 4.5 0 1016.5 12 4.5 4.5 0 0012 7.5zm0 2A2.5 2.5 0 1114.5 12 2.5 2.5 0 0112 9.5zM17 6.3a1 1 0 11-1 1 1 1 0 011-1z"/>
</svg>

  </a>

  {/* LinkedIn */}
  <a href="https://www.linkedin.com/in/gagan-deep-t-s-7ba388229/" target="_blank" className="hover:text-blue-600 transition">
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zm7.5 0h3.8v2.1h.1c.53-1 1.87-2.1 3.86-2.1 4.13 0 4.9 2.72 4.9 6.26V24h-4v-8.1c0-1.93-.03-4.41-2.69-4.41-2.7 0-3.11 2.11-3.11 4.27V24h-4V8.5z"/>
</svg>

  </a>

</div>

        </section>

      </main>
    </div>
  );
};

export default AboutPage;
