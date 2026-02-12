export default function Home() {
  return (
    <div className="bg-gray-100 text-gray-800">

     
      <header className="absolute top-6 w-full z-50">
        <nav className="relative max-w-6xl mx-auto px-10 py-4 
        bg-[#265BA6] rounded-full 
        shadow-[0_0_40px_rgba(63,79,168,0.6)] flex items-center">

          <img
            src="src/assets/logo.png"
            alt="logo"
            className="h-10"
          />

          
          <ul className="absolute left-1/2 -translate-x-1/2 flex gap-14 text-white text-lg items-center font-medium">

            <li className="bg-white text-[#3f4fa8] px-6 py-2 rounded-full">
              Home
            </li>

            <li className="hover:text-gray-200 cursor-pointer transition">
              Services
            </li>

            <li className="hover:text-gray-200 cursor-pointer transition">
              About us
            </li>

            <li className="hover:text-gray-200 cursor-pointer transition">
              Contact us
            </li>

          </ul>
        </nav>
      </header>

    
      <section className="relative h-screen">
        <img
          src="src/assets/Hero.png"
          alt="hero"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <h1 className="text-4xl md:text-5xl font-semibold mb-4">
            Exquisite Living Redefined.
          </h1>
          <p className="max-w-xl text-gray-200 mb-6 text-sm md:text-base">
            Discover a curated collection of the world’s most prestigious architectural masterpieces.
          </p>
          <button className="bg-[#265BA6] text-white px-6 py-3 rounded-full text-sm hover:bg-blue-800 transition">
            Explore more
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-semibold">Featured Properties</h2>
          <p className="text-gray-500 mt-3 text-sm">
            Explore our handpicked selection of premium properties
          </p>
        </div>

        <div className="overflow-hidden">
          <div className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar">

            {[
              { img: "image.png", tag: "FOR SALE", title: "Modern Vintage Apartment", price: "₹1.4 Cr", location: "Aya Nagar, New Delhi" },
              { img: "image2.png", tag: "EXCLUSIVE", title: "Luxurious Cottage House", price: "₹3.8 Cr", location: "Whitefield, Bangalore" },
              { img: "image3.png", tag: "NEW", title: "The Modern Aesthetic Estate", price: "₹2.7 Cr", location: "Kochi, Kerala" },
              { img: "image4.png", tag: "HOT", title: "Urban Skyline Flat", price: "₹2.1 Cr", location: "Mumbai, Maharashtra" },
              { img: "image2.png", tag: "NEW", title: "City Heights Residency", price: "₹3.2 Cr", location: "Pune, Maharashtra" },
            ].map((property, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full md:w-[28%] bg-white rounded-xl shadow-sm p-3"
              >
                <img
                  src={`src/assets/${property.img}`}
                  alt=""
                  className="rounded-lg mb-3 h-56 w-full object-cover"
                />

                <span className="text-[10px] bg-blue-600 text-white px-3 py-1 rounded-full">
                  {property.tag}
                </span>

                <h3 className="font-medium mt-2 text-sm">
                  {property.title}
                </h3>

                <p className="text-blue-600 font-semibold mt-1 text-sm">
                  {property.price}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  {property.location}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-12">
            A Record Built on Experience
          </h2>

          <div className="bg-white rounded-2xl shadow-sm py-10 grid grid-cols-2 md:grid-cols-4">
            {[
              ["5,000+", "Properties Listed"],
              ["10,000+", "Happy Customers"],
              ["15+", "Years Experience"],
              ["98%", "Success Rate"],
            ].map(([value, label], i) => (
              <div key={i}>
                <h3 className="text-2xl font-semibold">{value}</h3>
                <p className="text-xs text-gray-500 uppercase mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-semibold">Material Supply & Support</h2>
          <p className="text-gray-500 mt-3 text-sm">
            Build on Quality. Delivered with Trust
          </p>
        </div>

        <div className="overflow-hidden">
          <div className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar">

            {[
              { img: "image.png"},
              { img: "image2.png"},
              { img: "image3.png"},
              { img: "image.png"},
              { img: "image.png"},
              { img: "image2.png"},
              { img: "image3.png"}
            ].map((property, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full md:w-[28%] bg-white rounded-xl shadow-sm p-3"
              >
                <img
                  src={`src/assets/${property.img}`}
                  alt=""
                  className="rounded-lg mb-4 h-100 w-full object-cover"
                />

              </div>
            ))}

          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24">
  <div className="bg-[#dbe3f0] rounded-[40px] px-16 py-20 relative overflow-hidden">

    <div className="grid md:grid-cols-2 gap-16 items-center">

      <div>

        <h2 className="text-4xl md:text-5xl font-semibold leading-tight">
          Why choose <br />
          <span className="text-[#3f4fa8] font-bold">
            Amit Construction
          </span>{" "}
          ?
        </h2>

        <ul className="mt-10 space-y-6 text-lg text-gray-800">
          {[
            "Extensive property listing across prime locations",
            "Expert real estate agents with local market knowledge",
            "Transparent pricing and no hidden fees",
            "End-to-end support from search to closing",
          ].map((item, index) => (
            <li key={index} className="flex items-start gap-4">
              <span className="text-[#3f4fa8] text-2xl">✔</span>
              {item}
            </li>
          ))}
        </ul>

      </div>

      <div className="relative flex justify-center">
        <img
          src="src/assets/image4.png"
          alt="house"
          className="rounded-3xl w-full max-w-md"
        />

        <div className="absolute -bottom-10 left-10 bg-white rounded-2xl shadow-xl p-6 w-[340px]">

          <div className="text-yellow-400 text-lg mb-2">
            ★★★★★
          </div>

          <p className="text-sm text-gray-700 font-medium">
            “Handled everything with precision and care.”
          </p>

          <p className="text-xs text-gray-500 mt-2">
            Amit Construction listened carefully to our needs and helped us make decisions that felt right, not rushed.
          </p>

          <div className="flex items-center gap-3 mt-4">
            <img
              src="src/assets/image2.png"
              alt="avatar"
              className="w-8 h-8 rounded-full"
            />
            <p className="text-sm font-medium">Vikram Seth</p>
          </div>

        </div>
      </div>

    </div>

  </div>
</section>


      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8 text-sm text-gray-600">
          <div>
            <img src="src/assets/logo.png" alt="" className="h-8 mb-3" />
            <p>Your trusted partner in premium real estate.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Quick Links</h4>
            <ul className="space-y-1">
              <li>Home</li>
              <li>Services</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Services</h4>
            <ul className="space-y-1">
              <li>Buy Property</li>
              <li>Sell Property</li>
              <li>Rent Property</li>
              <li>Management</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Contact</h4>
            <p>📍 123 Real Estate Ave</p>
            <p>📞 +1 (555) 123-4567</p>
            <p>✉ info@estatepro.com</p>
          </div>
        </div>

        <div className="text-center text-xs text-gray-400 py-4 border-t">
          © 2026 EstatePro. All rights reserved.
        </div>
      </footer>

    </div>
  );
}
