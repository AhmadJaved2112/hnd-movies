// components/Footer.jsx
import React from 'react';
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaYoutube, 
  FaLinkedin,
  FaHeart,
  FaFilm,
  FaStar,
  FaTicketAlt,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt
} from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    explore: [
      { name: 'Home', link: '/#home' },
      { name: 'About Us', link: '/#about' },
      { name: 'Movies', link: '/movies' },
      { name: 'TV Shows', link: '/tv-shows' },
      { name: 'Coming Soon', link: '/coming-soon' },
      { name: 'Contact', link: '/#contact' },
    ],
    categories: [
      { name: 'Trending', link: '/trending' },
      { name: 'Popular', link: '/popular' },
      { name: 'Top Rated', link: '/top-rated' },
      { name: 'Upcoming', link: '/upcoming' },
      { name: 'Now Playing', link: '/now-playing' },
    ],
    support: [
      { name: 'Help Center', link: '/help' },
      { name: 'FAQs', link: '/faqs' },
      { name: 'Privacy Policy', link: '/privacy' },
      { name: 'Terms of Service', link: '/terms' },
      { name: 'Cookie Policy', link: '/cookies' },
    ]
  };

  const socialLinks = [
    { icon: FaFacebook, link: 'https://facebook.com', name: 'Facebook' },
    { icon: FaTwitter, link: 'https://twitter.com', name: 'Twitter' },
    { icon: FaInstagram, link: 'https://instagram.com', name: 'Instagram' },
    { icon: FaYoutube, link: 'https://youtube.com', name: 'YouTube' },
    { icon: FaLinkedin, link: 'https://linkedin.com', name: 'LinkedIn' },
  ];

  const contactInfo = [
    { icon: FaPhone, info: '+92 323 8305118' },
    { icon: FaEnvelope, info: 'ahmadjaved2112sgc@gmail.com' },
    { icon: FaMapMarkerAlt, info: 'Model Town C Bahawqalpur, Pakistan' },
  ];

  return (
    <footer className="bg-[#1C1C1E] text-gray-300 border-t border-gray-800">

      <div className="container mx-auto px-4 py-12 border-b border-b-gray-500">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          

          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <FaFilm className="text-3xl text-blue-500" />
              <span className="text-2xl font-bold text-white">HnD<span className="text-blue-500">Movies</span></span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Your ultimate destination for movies and TV shows. Discover, watch, and enjoy thousands of titles with us.
            </p>
            

            <div className="flex items-center space-x-1 text-yellow-400 mb-4">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <span className="text-gray-300 text-sm ml-2">4.8/5 (10k+ reviews)</span>
            </div>


            <div className="space-y-2">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-center space-x-3 text-sm">
                  <item.icon className="text-blue-500" />
                  <span>{item.info}</span>
                </div>
              ))}
            </div>
          </div>


          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Explore</h3>
            <ul className="space-y-2">
              {footerLinks.explore.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.link}
                    className="hover:text-blue-500 transition-colors duration-300 text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 group-hover:mr-2 h-0.5 bg-blue-500 transition-all duration-300"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>


          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Categories</h3>
            <ul className="space-y-2">
              {footerLinks.categories.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.link}
                    className="hover:text-blue-500 transition-colors duration-300 text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 group-hover:mr-2 h-0.5 bg-blue-500 transition-all duration-300"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.link}
                    className="hover:text-blue-500 transition-colors duration-300 text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 group-hover:mr-2 h-0.5 bg-blue-500 transition-all duration-300"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>


          <div className="lg:col-span-1">
            <h3 className="text-white font-semibold text-lg mb-4">Stay Updated</h3>
            <p className="text-sm mb-4">Subscribe to get notifications about new movies and exclusive offers.</p>
            
            <div className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Your email address"
                className="px-4 py-3 bg-[#2C2C2E] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white text-sm"
              />
              <button className="px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition duration-300 font-medium text-sm flex items-center justify-center space-x-2 cursor-pointer">
                <FaTicketAlt />
                <span>Subscribe</span>
              </button>
            </div>
          </div>
        </div>
        
      </div>


      <div className="py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
            <div className="flex items-center space-x-1">
              <span>© {currentYear} MovieFlix. All rights reserved.</span>
              <span className="hidden md:inline">|</span>
              <span className="flex items-center">
                Made with <FaHeart className="text-red-500 mx-1" /> for movie lovers
              </span>
            </div>
            <div className="flex space-x-4 mt-2 md:mt-0">
              <a href="/sitemap" className="hover:text-blue-500">Sitemap</a>
              <a href="/privacy" className="hover:text-blue-500">Privacy</a>
              <a href="/terms" className="hover:text-blue-500">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;