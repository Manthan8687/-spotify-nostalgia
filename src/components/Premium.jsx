import React from "react";

const plans = [
  {
    name: "Individual",
    price: "₹119 / month",
    features: [
      "1 Premium account",
      "Cancel anytime",
      "Subscribe or one-time payment"
    ],
    buttonColor: "bg-pink-300",
    buttonText: "Get Premium Individual",
    note: "Terms apply."
  },
  {
    name: "Duo",
    price: "₹149 / month",
    features: [
      "2 Premium accounts",
      "Cancel anytime",
      "Subscribe or one-time payment"
    ],
    buttonColor: "bg-yellow-300",
    buttonText: "Get Premium Duo",
    note: "For couples who reside at the same address. Terms apply."
  },
  {
    name: "Family",
    price: "₹179 / month",
    features: [
      "Up to 6 Premium accounts",
      "Control content marked as explicit",
      "Cancel anytime",
      "Subscribe or one-time payment"
    ],
    buttonColor: "bg-blue-300",
    buttonText: "Get Premium Family",
    note: "For up to 6 family members residing at the same address. Terms apply."
  },
  {
    name: "Student",
    price: "₹59 / month",
    features: [
      "1 verified Premium account",
      "Discount for eligible students",
      "Cancel anytime",
      "Subscribe or one-time payment"
    ],
    buttonColor: "bg-purple-300",
    buttonText: "Get Premium Student",
    note: "Offer available only to students at an accredited higher education institution. Terms apply."
  }
];

const PremiumPage = () => {
  return (
    <div className="text-white bg-black min-h-screen pt-20">
      <div className="bg-gradient-to-r from-pink-600 to-blue-700 p-12 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold pb-2">
          Get more out of your music with Premium Individual.
        </h1>
        <p className="text-lg mt-2">
          Enjoy uninterrupted music listening. Starting at only ₹119. Cancel anytime.
        </p>
        <div className="flex justify-center gap-4 mt-6">
          <button className="bg-white text-black px-5 py-2 rounded-full font-semibold hover:scale-105 transition">
            Get Premium Individual
          </button>
          <button className="border border-white px-5 py-2 rounded-full font-semibold hover:bg-white hover:text-black transition">
            View all plans
          </button>
        </div>
        <p className="text-sm mt-3 underline cursor-pointer">Terms apply.</p>
      </div>

      <div className="text-center p-8">
        <h2 className="text-2xl font-bold mb-4">Affordable plans for any situation</h2>
        <p className="text-zinc-300 mb-6 max-w-2xl mx-auto">
          Choose a Premium plan and listen to ad-free music without limits on your phone,
          speaker, and other devices. Pay in various ways. Cancel anytime.
        </p>
        <div className="flex justify-center gap-4 mb-10 flex-wrap">
          <img src="/image/paytm1.jpg" alt="Paytm" className="h-8 border-full rounded" />
          <img src="/image/gpay1.webp" alt="UPI" className="h-8 border-full rounded" />
          <img src="/image/upi.jpeg" alt="Google Pay" className="h-8 border-full rounded" />
          <span className="text-zinc-400 text-sm">+ 6 more</span>
        </div>
      </div>

      <div className="text-center mb-10">
        <h3 className="text-xl text-2xl font-bold mb-4">All Premium plans include</h3>
        <ul className="text-zinc-300 space-y-2">
          <li>✓ Ad-free music listening</li>
          <li>✓ Download to listen offline</li>
          <li>✓ Play songs in any order</li>
          <li>✓ High audio quality</li>
          <li>✓ Listen with friends in real time</li>
          <li>✓ Organize listening queue</li>
          <li>✓ Listening insights (not in Mini)</li>
        </ul>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-8 pb-20">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className="bg-zinc-900 p-6 rounded-xl shadow-md flex flex-col justify-between"
          >
            <div>
              <h4 className="text-xl font-bold mb-2 text-white">{plan.name}</h4>
              <p className="text-lg mb-4 text-white">{plan.price}</p>
              <ul className="text-zinc-300 text-sm space-y-2 mb-6">
                {plan.features.map((feat, i) => (
                  <li key={i}>• {feat}</li>
                ))}
              </ul>
            </div>
            <div>
              <button
                className={`w-full ${plan.buttonColor} text-black font-semibold py-2 rounded-full hover:scale-105 transition`}
              >
                {plan.buttonText}
              </button>
              <p className="text-xs text-zinc-400 mt-2 underline cursor-pointer">
                {plan.note}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ Bottom table with extra bottom padding to prevent overlap */}
      <div className="flex justify-center px-4 pb-[120px]">
        <div className="w-full max-w-4xl">
          <h2 className="text-2xl font-bold text-center mb-4">
            Experience the difference
          </h2>
          <p className="text-center text-zinc-400 mb-6">
            Go Premium and enjoy full control of your listening. Cancel anytime.
          </p>
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="text-zinc-300 border-b border-zinc-700">
                <th className="py-2 px-3 font-normal">What you'll get</th>
                <th className="py-2 px-3 font-normal">Spotify's Free plan</th>
                <th className="py-2 px-3 font-normal">Premium</th>
              </tr>
            </thead>
            <tbody>
              {[
                "Ad-free music listening",
                "Download songs",
                "Play songs in any order",
                "High quality audio",
                "Listen with friends in real time",
                "Organize listening queue",
                "Listening insights"
              ].map((feature, index) => (
                <tr
                  key={index}
                  className="border-b border-zinc-800 hover:bg-zinc-900"
                >
                  <td className="py-3 px-3 font-semibold underline text-white">
                    {feature}
                  </td>
                  <td className="py-3 px-3 text-center text-zinc-400">—</td>
                  <td className="py-3 px-3 text-center text-green-400 text-xl">
                    ✓
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PremiumPage;
