import { Mountain } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Mountain className="w-10 h-10 text-gray-900" />
            <span className="text-2xl font-bold text-gray-900">Summit ID</span>
          </div>
          <Link 
            href="/auth/login"
            className="px-6 py-2 border-2 border-black text-black rounded-full font-semibold hover:bg-black hover:text-white transition-colors"
          >
            Sign In
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-gray-900">
              Your Running
              <br />
              <span className="text-gray-700">Companion</span>
            </h1>
            
            <p className="text-xl text-gray-700 max-w-lg">
              Track your runs, monitor your progress, and connect with fellow runners. 
              Summit ID helps you reach your fitness goals one step at a time.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/auth/login" className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors">
                Get Started
              </Link>
              <button className="border-2 border-black text-black px-8 py-4 rounded-full font-semibold hover:bg-black hover:text-white transition-colors">
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div>
                <div className="text-3xl font-bold text-gray-900">10K+</div>
                <div className="text-gray-600">Active Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">50K+</div>
                <div className="text-gray-600">Runs Tracked</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">4.8★</div>
                <div className="text-gray-600">App Rating</div>
              </div>
            </div>
          </div>

          {/* Right Content - Phone Mockups */}
          <div className="relative h-[600px] lg:h-[700px]">
            {/* Phone 1 */}
            <div className="absolute left-0 top-0 w-[280px] lg:w-[320px] transform -rotate-6 hover:rotate-0 transition-transform duration-300">
              <PhoneMockup
                title="Jogging Sore"
                user="Zaki Hazimi"
                distance="4.5 KM"
                duration="32 m"
                pace="7.11 m/km"
                showMap={true}
              />
            </div>

            {/* Phone 2 */}
            <div className="absolute right-0 top-12 w-[280px] lg:w-[320px] transform rotate-6 hover:rotate-0 transition-transform duration-300">
              <PhoneMockup
                title="Joging Seru-Seruah"
                user="Rendi s Dinaga"
                distance="4.65 km"
                duration="7.01 m/km"
                pace="33m 1s"
                showImage={true}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-16 tracking-tight text-gray-900">Why Choose Summit ID?</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            title="Track Your Progress"
            description="Monitor distance, pace, and duration with GPS tracking"
            icon="📊"
          />
          <FeatureCard
            title="Social Running"
            description="Connect with friends and share your achievements"
            icon="👥"
          />
          <FeatureCard
            title="Detailed Analytics"
            description="Get insights into your performance and improvements"
            icon="📈"
          />
        </div>
      </section>
    </main>
  );
}

// Phone Mockup Component
function PhoneMockup({
  title,
  user,
  distance,
  duration,
  pace,
  showMap = false,
  showImage = false,
}: {
  title: string;
  user: string;
  distance: string;
  duration: string;
  pace: string;
  showMap?: boolean;
  showImage?: boolean;
}) {
  return (
    <div className="bg-black rounded-[3rem] p-4 shadow-2xl">
      <div className="bg-gray-900 rounded-[2.5rem] overflow-hidden">
        {/* Status Bar */}
        <div className="bg-gray-900 px-6 py-3 flex justify-between items-center text-white text-xs">
          <span>9:41</span>
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-white rounded-sm"></div>
            <div className="w-4 h-4 bg-white rounded-sm"></div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-gray-800 text-white p-6 space-y-4">
          {/* Header */}
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">Home</h3>
            <div className="flex gap-3">
              <div className="w-6 h-6 bg-gray-700 rounded-full"></div>
              <div className="w-6 h-6 bg-primary rounded-full"></div>
            </div>
          </div>

          {/* User Info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full"></div>
            <div>
              <div className="font-semibold">{user}</div>
              <div className="text-xs text-gray-400">Today, 08:45</div>
            </div>
          </div>

          {/* Activity Title */}
          <div>
            <h4 className="text-2xl font-bold mb-2">{title}</h4>
            <div className="flex gap-6 text-sm">
              <div>
                <div className="text-2xl font-bold">{distance}</div>
                <div className="text-gray-400">Distance</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{duration}</div>
                <div className="text-gray-400">Duration</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{pace}</div>
                <div className="text-gray-400">Pace</div>
              </div>
            </div>
          </div>

          {/* Map or Image */}
          <div className="h-48 bg-gray-700 rounded-xl overflow-hidden">
            {showMap && (
              <div className="w-full h-full bg-gradient-to-br from-green-400/20 to-gray-700 flex items-center justify-center">
                <div className="text-primary text-4xl">🗺️</div>
              </div>
            )}
            {showImage && (
              <div className="w-full h-full bg-gradient-to-br from-red-900 to-gray-700 flex items-center justify-center">
                <div className="text-6xl">🏃</div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-around pt-4">
            <button className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
              <span className="text-xs">Like</span>
            </button>
            <button className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
              <span className="text-xs">Comment</span>
            </button>
            <button className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
              <span className="text-xs">Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Feature Card Component
function FeatureCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: string;
}) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-3 tracking-tight text-gray-900">{title}</h3>
      <p className="text-gray-700">{description}</p>
    </div>
  );
}
