export default function FreeWebsite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-white text-gray-900">
      <header className="flex items-center justify-between px-8 py-5 shadow-md bg-white sticky top-0">
        <h1 className="text-2xl font-bold">www.mindgame.com</h1>
        <nav className="space-x-6 text-lg">
          <a href="#home" className="hover:text-blue-600">Home</a>
          <a href="#news" className="hover:text-blue-600">News</a>
          <a href="#games" className="hover:text-blue-600">Games</a>
          <a href="#music" className="hover:text-blue-600">Music</a>
          <a href="#todo" className="hover:text-blue-600">To-Do List</a>
          <a href="#social" className="hover:text-blue-600">Social Links</a>
          <a href="#shopping" className="hover:text-blue-600">Shopping</a>
        </nav>
      </header>

      <section
        id="home"
        className="flex flex-col items-center justify-center text-center px-6 py-24"
      >
        <h2 className="text-5xl font-extrabold mb-6">
          Build Your Dream Online Presence
        </h2>
        <p className="text-xl max-w-2xl text-gray-700 mb-8">
          A clean, modern, and fully responsive website template you can use for
          school projects, businesses, portfolios, or personal branding.
        </p>
        <button className="bg-blue-600 text-white px-8 py-3 rounded-2xl text-lg shadow-lg hover:bg-blue-700 transition">
          Get Started
        </button>
      </section>

      <section id="news" className="px-8 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-8 text-center">Latest India News</h3>
          <p className="text-center text-gray-600 mb-10">
            Stay updated with the latest headlines, technology updates, sports,
            entertainment, and national events from across India.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-3xl p-6 shadow-md hover:shadow-xl transition">
              <h4 className="text-2xl font-semibold mb-3">Breaking News</h4>
              <p className="text-gray-700">
                Live national headlines and important current affairs updates.
              </p>
            </div>

            <div className="bg-blue-50 rounded-3xl p-6 shadow-md hover:shadow-xl transition">
              <h4 className="text-2xl font-semibold mb-3">Technology</h4>
              <p className="text-gray-700">
                Latest updates from India’s tech world, gadgets, and innovation.
              </p>
            </div>

            <div className="bg-blue-50 rounded-3xl p-6 shadow-md hover:shadow-xl transition">
              <h4 className="text-2xl font-semibold mb-3">Sports</h4>
              <p className="text-gray-700">
                Cricket, football, esports, and other trending sports stories.
              </p>
            </div>

            <div className="bg-blue-50 rounded-3xl p-6 shadow-md hover:shadow-xl transition">
              <h4 className="text-2xl font-semibold mb-3">Entertainment</h4>
              <p className="text-gray-700">
                Bollywood, music, creators, and celebrity updates.
              </p>
            </div>

            <div className="bg-blue-50 rounded-3xl p-6 shadow-md hover:shadow-xl transition">
              <h4 className="text-2xl font-semibold mb-3">Business</h4>
              <p className="text-gray-700">
                Indian market trends, startups, and financial developments.
              </p>
            </div>

            <div className="bg-blue-50 rounded-3xl p-6 shadow-md hover:shadow-xl transition">
              <h4 className="text-2xl font-semibold mb-3">Trending Topics</h4>
              <p className="text-gray-700">
                Viral stories and social media trends happening across India.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="games" className="px-8 py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-6">Games</h3>
          <p className="text-center text-gray-600 mb-12">
            Explore browser games, mobile games, retro classics, multiplayer titles, and trending gaming content.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <h4 className="text-2xl font-semibold mb-3">Browser Games</h4>
              <p className="text-gray-700">Play instant online games directly in your browser.</p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <h4 className="text-2xl font-semibold mb-3">Mobile Games</h4>
              <p className="text-gray-700">Discover trending Android and iOS games.</p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <h4 className="text-2xl font-semibold mb-3">Retro Classics</h4>
              <p className="text-gray-700">Enjoy iconic classic and vintage games.</p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <h4 className="text-2xl font-semibold mb-3">Multiplayer</h4>
              <p className="text-gray-700">Play competitive and cooperative online games.</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
              <input
                type="text"
                placeholder="Search games, genres, platforms..."
                className="w-full md:w-2/3 p-4 rounded-2xl border text-lg"
              />

              <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl hover:bg-blue-700 transition">
                Search Games
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-50 rounded-3xl p-6 shadow-md">
                <h4 className="text-xl font-semibold mb-2">Trending Games</h4>
                <p className="text-gray-700">See the most popular games worldwide.</p>
              </div>

              <div className="bg-green-50 rounded-3xl p-6 shadow-md">
                <h4 className="text-xl font-semibold mb-2">Game Reviews</h4>
                <p className="text-gray-700">Ratings, reviews, and player feedback.</p>
              </div>

              <div className="bg-purple-50 rounded-3xl p-6 shadow-md">
                <h4 className="text-xl font-semibold mb-2">Live Events</h4>
                <p className="text-gray-700">Gaming tournaments and esports updates.</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <h4 className="text-2xl font-semibold mb-3">Action</h4>
              <p className="text-gray-700">Fast-paced combat and adventure games.</p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <h4 className="text-2xl font-semibold mb-3">Racing</h4>
              <p className="text-gray-700">High-speed car and bike racing experiences.</p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <h4 className="text-2xl font-semibold mb-3">Puzzle</h4>
              <p className="text-gray-700">Brain-training and logic challenge games.</p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <h4 className="text-2xl font-semibold mb-3">Sports</h4>
              <p className="text-gray-700">Football, cricket, basketball, and more.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <h4 className="text-2xl font-semibold mb-3">Perfect Circle</h4>
              <p className="text-gray-700">Test your precision by drawing the perfect circle.</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <h4 className="text-2xl font-semibold mb-3">Typing Games</h4>
              <p className="text-gray-700">Improve typing speed and accuracy with fun challenges.</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <h4 className="text-2xl font-semibold mb-3">Aim Trainer</h4>
              <p className="text-gray-700">Enhance reaction time and aiming precision.</p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <h4 className="text-2xl font-semibold mb-3">Memory Games</h4>
              <p className="text-gray-700">Train your memory with exciting brain exercises.</p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <h4 className="text-2xl font-semibold mb-3">Reaction Tests</h4>
              <p className="text-gray-700">Challenge your reflexes and response speed.</p>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-sky-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <h4 className="text-2xl font-semibold mb-3">IQ Challenges</h4>
              <p className="text-gray-700">Solve logic puzzles and brain teasers.</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-10 text-center border">
            <h4 className="text-5xl font-extrabold text-blue-600 mb-4">9999999+ Games</h4>
            <p className="text-xl text-gray-700">
              Explore endless categories, mini-games, puzzles, multiplayer experiences, and trending titles.
            </p>
          </div>
        </div>
      </section>

      <section id="music" className="px-8 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-bold mb-6 text-center">Music</h3>
          <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12">
            Explore officially released music from classical collections of the
            1800s to the latest trending releases.
          </p>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="bg-blue-50 rounded-3xl p-6 shadow-lg">
              <h4 className="text-2xl font-semibold mb-3">1800s Classics</h4>
              <p className="text-gray-700">Historic classical and orchestral music collections.</p>
            </div>

            <div className="bg-blue-50 rounded-3xl p-6 shadow-lg">
              <h4 className="text-2xl font-semibold mb-3">Retro Hits</h4>
              <p className="text-gray-700">80s, 90s, and iconic vintage music playlists.</p>
            </div>

            <div className="bg-blue-50 rounded-3xl p-6 shadow-lg">
              <h4 className="text-2xl font-semibold mb-3">Trending Now</h4>
              <p className="text-gray-700">Latest popular songs and viral music tracks.</p>
            </div>

            <div className="bg-blue-50 rounded-3xl p-6 shadow-lg">
              <h4 className="text-2xl font-semibold mb-3">New Releases</h4>
              <p className="text-gray-700">Fresh officially released songs and albums.</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-3xl p-8 shadow-xl mb-10">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
              <input
                type="text"
                placeholder="Search songs, artists, albums..."
                className="w-full md:w-2/3 p-4 rounded-2xl border"
              />

              <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl hover:bg-blue-700 transition">
                Search Music
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-3xl p-6 shadow-md">
                <h4 className="text-xl font-semibold mb-2">Top Playlists</h4>
                <p className="text-gray-700">Discover curated playlists from every music era.</p>
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-md">
                <h4 className="text-xl font-semibold mb-2">Upload Music</h4>
                <p className="text-gray-700">Artists and users can upload officially owned music.</p>
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-md">
                <h4 className="text-xl font-semibold mb-2">Offline Downloads</h4>
                <p className="text-gray-700">Download licensed tracks where available.</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8 border">
            <h4 className="text-2xl font-semibold mb-4">Now Playing</h4>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <p className="text-xl font-bold">MindGame Music Player</p>
                <p className="text-gray-600">High-quality streaming experience</p>
              </div>

              <div className="flex gap-4">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-2xl hover:bg-blue-700 transition">Play</button>
                <button className="bg-gray-200 px-6 py-3 rounded-2xl hover:bg-gray-300 transition">Pause</button>
                <button className="bg-gray-200 px-6 py-3 rounded-2xl hover:bg-gray-300 transition">Next</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="todo" className="px-8 py-20 bg-gray-100">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-4xl font-bold mb-6 text-center">To-Do List App</h3>
          <p className="text-center text-gray-600 mb-10">
            Organize your tasks, track progress, and stay productive with a modern task manager.
          </p>

          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <input
                type="text"
                placeholder="Add a new task..."
                className="flex-1 p-4 rounded-2xl border text-lg"
              />

              <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl text-lg hover:bg-blue-700 transition">
                Add Task
              </button>
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
              <button className="bg-blue-100 px-5 py-2 rounded-2xl hover:bg-blue-200 transition">All Tasks</button>
              <button className="bg-green-100 px-5 py-2 rounded-2xl hover:bg-green-200 transition">Completed</button>
              <button className="bg-yellow-100 px-5 py-2 rounded-2xl hover:bg-yellow-200 transition">Pending</button>
              <button className="bg-red-100 px-5 py-2 rounded-2xl hover:bg-red-200 transition">Important</button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between bg-gray-50 p-5 rounded-2xl shadow-sm">
                <div className="flex items-center gap-4">
                  <input type="checkbox" className="w-5 h-5" />
                  <div>
                    <h4 className="text-lg font-semibold">Complete Daily Challenges</h4>
                    <p className="text-gray-500">Today • High Priority</p>
                  </div>
                </div>
                <button className="text-red-500 hover:text-red-700">Delete</button>
              </div>

              <div className="flex items-center justify-between bg-gray-50 p-5 rounded-2xl shadow-sm">
                <div className="flex items-center gap-4">
                  <input type="checkbox" className="w-5 h-5" />
                  <div>
                    <h4 className="text-lg font-semibold">Listen to New Playlist</h4>
                    <p className="text-gray-500">Tomorrow • Medium Priority</p>
                  </div>
                </div>
                <button className="text-red-500 hover:text-red-700">Delete</button>
              </div>

              <div className="flex items-center justify-between bg-gray-50 p-5 rounded-2xl shadow-sm">
                <div className="flex items-center gap-4">
                  <input type="checkbox" className="w-5 h-5" />
                  <div>
                    <h4 className="text-lg font-semibold">Read Latest India News</h4>
                    <p className="text-gray-500">Weekend • Low Priority</p>
                  </div>
                </div>
                <button className="text-red-500 hover:text-red-700">Delete</button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-10">
              <div className="bg-blue-50 rounded-3xl p-6 text-center shadow-md">
                <h4 className="text-3xl font-bold">24</h4>
                <p className="text-gray-700">Total Tasks</p>
              </div>

              <div className="bg-green-50 rounded-3xl p-6 text-center shadow-md">
                <h4 className="text-3xl font-bold">16</h4>
                <p className="text-gray-700">Completed</p>
              </div>

              <div className="bg-yellow-50 rounded-3xl p-6 text-center shadow-md">
                <h4 className="text-3xl font-bold">8</h4>
                <p className="text-gray-700">Pending</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="social" className="px-8 py-20 bg-white text-center">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-6">Social Links</h3>
          <p className="text-gray-600 mb-10">
            Quick access to popular social and entertainment platforms.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <a href="https://instagram.com" target="_blank" className="bg-pink-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition text-left">
              <h4 className="text-2xl font-semibold mb-2">Instagram</h4>
              <p className="text-gray-700">Share photos, reels, and stories.</p>
            </a>

            <a href="https://youtube.com" target="_blank" className="bg-red-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition text-left">
              <h4 className="text-2xl font-semibold mb-2">YouTube</h4>
              <p className="text-gray-700">Watch videos, music, and live streams.</p>
            </a>

            <a href="https://discord.com" target="_blank" className="bg-indigo-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition text-left">
              <h4 className="text-2xl font-semibold mb-2">Discord</h4>
              <p className="text-gray-700">Join communities and chat with friends.</p>
            </a>

            <a href="https://x.com" target="_blank" className="bg-gray-100 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition text-left">
              <h4 className="text-2xl font-semibold mb-2">X (Twitter)</h4>
              <p className="text-gray-700">Explore trending posts and discussions.</p>
            </a>

            <a href="https://facebook.com" target="_blank" className="bg-blue-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition text-left">
              <h4 className="text-2xl font-semibold mb-2">Facebook</h4>
              <p className="text-gray-700">Connect with people and communities.</p>
            </a>

            <a href="https://reddit.com" target="_blank" className="bg-orange-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition text-left">
              <h4 className="text-2xl font-semibold mb-2">Reddit</h4>
              <p className="text-gray-700">Discover online communities and trends.</p>
            </a>

            <a href="https://spotify.com" target="_blank" className="bg-green-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition text-left">
              <h4 className="text-2xl font-semibold mb-2">Spotify</h4>
              <p className="text-gray-700">Listen to music and podcasts.</p>
            </a>

            <a href="https://pinterest.com" target="_blank" className="bg-rose-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition text-left">
              <h4 className="text-2xl font-semibold mb-2">Pinterest</h4>
              <p className="text-gray-700">Explore creative ideas and inspiration.</p>
            </a>

            <a href="https://linkedin.com" target="_blank" className="bg-sky-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition text-left">
              <h4 className="text-2xl font-semibold mb-2">LinkedIn</h4>
              <p className="text-gray-700">Professional networking and opportunities.</p>
            </a>

            <a href="https://twitch.tv" target="_blank" className="bg-violet-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition text-left">
              <h4 className="text-2xl font-semibold mb-2">Twitch</h4>
              <p className="text-gray-700">Watch gaming and live entertainment streams.</p>
            </a>

            <a href="https://telegram.org" target="_blank" className="bg-cyan-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition text-left">
              <h4 className="text-2xl font-semibold mb-2">Telegram</h4>
              <p className="text-gray-700">Fast messaging and public channels.</p>
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="px-8 py-20 bg-white text-center">
        <h3 className="text-4xl font-bold mb-6">Contact</h3>
        <p className="text-lg text-gray-700 mb-8">
          Email: yourname@example.com
        </p>

        <form className="max-w-xl mx-auto grid gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-4 rounded-2xl border"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="p-4 rounded-2xl border"
          />

          <textarea
            placeholder="Your Message"
            rows="5"
            className="p-4 rounded-2xl border"
          ></textarea>

          <button className="bg-blue-600 text-white py-3 rounded-2xl text-lg hover:bg-blue-700 transition">
            Send Message
          </button>
        </form>
      </section>

      <section id="shopping" className="px-8 py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-6">Shopping</h3>
          <p className="text-gray-600 mb-10">
            Access popular shopping platforms directly from MindGame.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <a href="https://amazon.in" target="_blank" className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition text-left">
              <h4 className="text-2xl font-semibold mb-2">Amazon</h4>
              <p className="text-gray-700">Shop electronics, fashion, books, and more.</p>
            </a>

            <a href="https://flipkart.com" target="_blank" className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition text-left">
              <h4 className="text-2xl font-semibold mb-2">Flipkart</h4>
              <p className="text-gray-700">Discover deals on gadgets, clothing, and home products.</p>
            </a>

            <a href="https://myntra.com" target="_blank" className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition text-left">
              <h4 className="text-2xl font-semibold mb-2">Myntra</h4>
              <p className="text-gray-700">Explore fashion and lifestyle collections.</p>
            </a>

            <a href="https://meesho.com" target="_blank" className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition text-left">
              <h4 className="text-2xl font-semibold mb-2">Meesho</h4>
              <p className="text-gray-700">Affordable shopping for daily essentials.</p>
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white text-center py-6">
        <p>© 2026 My Website. All rights reserved.</p>
      </footer>
    </div>
  );
}
