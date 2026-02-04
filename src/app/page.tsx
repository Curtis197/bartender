import { ArrowRight, Star } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-gray-900">BrandConnect</div>
          <nav className="hidden md:flex gap-8">
            <a href="#features" className="text-gray-600 hover:text-gray-900">Features</a>
            <a href="#how-it-works" className="text-gray-600 hover:text-gray-900">How It Works</a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900">Pricing</a>
          </nav>
          <div className="flex items-center gap-4">
            <button className="hidden sm:block text-gray-600 hover:text-gray-900">Sign In</button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center gap-2">
              <span>Sign Up</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
            Get Paid for Your Social Media Posts
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Connect with online businesses, share their products, and earn rewards.
            No matter how many followers you have.
          </p>
          <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-md text-lg font-medium hover:bg-blue-700">
            Start Earning Now
          </button>
          <div className="mt-4 text-sm text-gray-500">14-day free trial, no credit card required</div>
        </section>

        <section id="how-it-works" className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-extrabold text-gray-900">How It Works</h2>
              <p className="mt-2 text-lg text-gray-600">A simple process for users and businesses.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">For Social Media Users</h3>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex items-start">
                    <Star className="w-6 h-6 text-yellow-400 mr-3 mt-1" />
                    <span>Sign up and connect your social media accounts.</span>
                  </li>
                  <li className="flex items-start">
                    <Star className="w-6 h-6 text-yellow-400 mr-3 mt-1" />
                    <span>Browse and join campaigns from exciting brands.</span>
                  </li>
                  <li className="flex items-start">
                    <Star className="w-6 h-6 text-yellow-400 mr-3 mt-1" />
                    <span>Post content and get rewarded.</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">For Businesses</h3>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex items-start">
                    <Star className="w-6 h-6 text-green-400 mr-3 mt-1" />
                    <span>Create a campaign and set your goals.</span>
                  </li>
                  <li className="flex items-start">
                    <Star className="w-6 h-6 text-green-400 mr-3 mt-1" />
                    <span>Reach a wider audience through authentic user-generated content.</span>
                  </li>
                  <li className="flex items-start">
                    <Star className="w-6 h-6 text-green-400 mr-3 mt-1" />
                    <span>Track your campaign's performance and ROI.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 BrandConnect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
