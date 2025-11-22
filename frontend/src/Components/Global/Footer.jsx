import { NavLink } from 'react-router'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import logo from '../../assets/img/logo.png'

const Footer = () => {
  return (
    <footer className="bg-base-300 text-base-content border-t border-gray-200 mt-10">
      <div className="max-w-[1440px] mx-auto px-5 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col items-start gap-3">
          <img src={logo} alt="Lurnix Logo" className="h-12 w-auto" />
          <p className="text-sm text-gray-600">Lurnix helps you master languages with fun, interactive lessons and real-world practice.</p>
          <div className="flex gap-3 mt-2">
            <a href="#"><FaFacebookF className="w-5 h-5 hover:text-primary transition" /></a>
            <a href="#"><FaTwitter className="w-5 h-5 hover:text-primary transition" /></a>
            <a href="#"><FaInstagram className="w-5 h-5 hover:text-primary transition" /></a>
            <a href="#"><FaLinkedinIn className="w-5 h-5 hover:text-primary transition" /></a>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-lg">Quick Links</h3>
          <NavLink to="/" className="hover:text-primary transition">Home</NavLink>
          <NavLink to="/about" className="hover:text-primary transition">About</NavLink>
          <NavLink to="/learning" className="hover:text-primary transition">Learning</NavLink>
          <NavLink to="/friends" className="hover:text-primary transition">Friends</NavLink>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-lg">Resources</h3>
          <NavLink to="/blog" className="hover:text-primary transition">Blog</NavLink>
          <NavLink to="/faq" className="hover:text-primary transition">FAQ</NavLink>
          <NavLink to="/support" className="hover:text-primary transition">Support</NavLink>
          <NavLink to="/contact" className="hover:text-primary transition">Contact</NavLink>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-lg">Subscribe</h3>
          <p className="text-sm text-gray-600">Get latest lessons and updates directly to your inbox.</p>
          <div className="flex mt-2">
            <input type="email" placeholder="Your email" className="input input-bordered w-full rounded-r-none" />
            <button className="btn btn-primary rounded-l-none">Subscribe</button>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 mt-8 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Lurnix. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
