import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  return (
    <footer className="bg-secondary  py-6 mt-10 text-center text-gray-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-b border-b-dark pb-10 mb-10 gap-16">
          <div className="text-left">
            <h2 className="font-secondary text-gray-900 text-xl mb-2">
              Winklink Water Solutions Ltd
            </h2>
            <p className="font-primary">
              Kcb Building 6th flr Room 7, Enterprise Rd, Nairobi
            </p>
            <address className="mt-6 space-y-3 not-italic font-primary text-base">
              <div className="flex items-start">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="mt-1 mr-3 text-gray-900 text-lg"
                />
                <p>P.O. Box 38357-00200, Nairobi, Kenya</p>
              </div>
              <div className="flex items-start">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="mt-1 mr-3 text-gray-900 text-lg"
                />
                <p>(+254) 710798732, (+254) 736337750</p>
              </div>
              <div className="flex items-start">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="mt-1 mr-3 text-gray-900 text-lg"
                />
                <p>winklinkwater@gmail.com</p>
              </div>
            </address>
          </div>
          <div className="text-left">
            <h2 className="font-secondary text-xl text-gray-900 mb-2">
              Site Map
            </h2>
            <ul className=" space-y-2 font-primary text-base">
              <li className="flex items-start before:content-['-'] before:mr-2 text-gray-900">
                <a
                  href="#home"
                  className="text-gray-300 hover:text-gray-900 transition"
                >
                  Home
                </a>
              </li>
              <li className="flex items-start before:content-['-'] before:mr-2 text-gray-900">
                <a
                  href="#services"
                  className="text-gray-300 hover:text-gray-900 transition"
                >
                  Our Services
                </a>
              </li>
              <li className="flex items-start before:content-['-'] before:mr-2 text-gray-900">
                <a
                  href="#services"
                  className="text-gray-300 hover:text-gray-900 transition"
                >
                  Our Products
                </a>
              </li>
              <li className="flex items-start before:content-['-'] before:mr-2 text-gray-900">
                <a
                  href="#about"
                  className="text-gray-300 hover:text-gray-900 transition"
                >
                  About Us
                </a>
              </li>
              <li className="flex items-start before:content-['-'] before:mr-2 text-gray-900">
                <a
                  href="#leadership"
                  className="text-gray-300 hover:text-gray-900 transition"
                >
                  Leadership
                </a>
              </li>
              <li className="flex items-start before:content-['-'] before:mr-2 text-gray-900">
                <a
                  href="#contact"
                  className="text-gray-300 hover:text-gray-900 transition"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
          <div className="text-left">
            <h2 className="font-secondary text-gray-900 text-xl mb-2">
              Follow Us
            </h2>
            <p className="font-primary text-base mt-2">
              Stay connected for updates on our high-quality water purification
              systems and professional installation services across Kenya.
            </p>
            <div className="flex space-x-5 mt-4">
              <a
                href=" https://www.instagram.com/winklink2025?igsh=MW5kM2dobnI3dGZkaQ=="
                target="_blank"
                className="text-gray-900 hover:scale-110 transition"
              >
                <FontAwesomeIcon icon={faInstagram} size="2x" />
              </a>

              <a
                href="https://www.facebook.com/share/1FLEEaA9y7/"
                target="_blank"
                className="text-gray-900 hover:scale-110 transition"
              >
                <FontAwesomeIcon icon={faFacebook} size="2x" />
              </a>

              <a
                href="https://www.tiktok.com/@winklink.water?_r=1&_t=ZS-95ng0rcoWM3"
                target="_blank"
                className="text-gray-900 hover:scale-110 transition"
              >
                <FontAwesomeIcon icon={faTiktok} size="2x" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="text-base text-dark font-primary2 space-y-1">
        <p>© {new Date().getFullYear()} Winklink Water Solutions Ltd</p>
        <p className="text-base mt-2">
          Reliable water purification & installation services
        </p>
      </div>
    </footer>
  );
}
