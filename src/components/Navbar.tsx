"use client";

import { useState } from "react";
import { faXmark, faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { faBars } from "@fortawesome/free-solid-svg-icons/faBars";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 left-0 z-50">
      <nav
        id="navbar"
        className="mx-auto px-4 lg:px-8 py-4 flex items-center justify-between bg-white transition-shadow duration-300"
      >
        <a className="flex items-center gap-1">
          <Image
            src="/images/logo-w.png"
            alt="winklink logo"
            width={48}
            height={48}
            className="object-contain"
            priority
          />
          <div className="text-accent font-bold w-55 pt-1 font-secondary">
            <span className="block text-xl font-extrabold uppercase text-start tracking-wide ">
              Winklink Water
            </span>
            <span className="block text-base uppercase text-start tracking-[0.3em] pl-1">
              Solutions LTD
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden xl:flex items-center space-x-8">
          <ul className="hidden lg:flex space-x-6 pr-10 text-lg">
            <li className="mr-10">
              <a
                href="#home"
                className=" hover:text-blue-500 transition text-accent font-secondary text-xl "
              >
                Home
              </a>
            </li>
            <li className="mr-10">
              <a
                href="#solutions"
                className=" text-accent hover:text-blue-500 transition text-xl font-secondary"
              >
                Our Solutions
              </a>
            </li>
            <li className="relative mr-10">
              <button
                onClick={() => setIsAboutOpen(!isAboutOpen)}
                className="flex items-center gap-2 text-accent hover:text-blue-500 transition text-xl font-secondary"
              >
                About
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`transition-transform duration-300 ${
                    isAboutOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>

              {isAboutOpen && (
                <ul className="absolute top-full left-0 mt-2 w-40 bg-white shadow-lg rounded-md py-2">
                  <li>
                    <a
                      href="#about"
                      onClick={() => setIsAboutOpen(false)}
                      className="block px-4 py-2 hover:bg-blue-100 text-accent hover:text-blue-500 transition text-xl font-secondary"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#leadership"
                      onClick={() => setIsAboutOpen(false)}
                      className="block px-4 py-2 hover:bg-blue-100 text-accent hover:text-blue-500 transition text-xl font-secondary"
                    >
                      Leadership
                    </a>
                  </li>
                </ul>
              )}
            </li>

            <li className="mr-10">
              <a
                href="#products"
                className=" text-accent hover:text-blue-500 transition text-xl font-secondary"
              >
                Our Products
              </a>
            </li>

            <li>
              <a
                href="#contact"
                className=" text-accent hover:text-blue-500 transition text-xl font-secondary"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="xl:hidden text-accent hover:text-blue-500 transition"
        >
          <FontAwesomeIcon icon={faBars} size="xl" />
        </button>

        {/* mobile menu */}
        <div
          className={`fixed top-0 left-0 flex-col items-center w-full h-full bg-linear-to-br from-secondary via-accent to-primary z-50  transform transition-transform duration-300 ease-in-out xl:hidden ${
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center  mb-8 mt-4 mx-8 justify-between">
            <a>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight font-secondary">
                Winklink Water Solutions Ltd
              </h1>
            </a>
            <button onClick={() => setIsMobileMenuOpen(false)}>
              <FontAwesomeIcon icon={faXmark} size="1x" />
            </button>
          </div>

          <ul className="mx-8 text-base space-y-6 mt-20">
            <li>
              <a
                href="#home"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-dark transition text-xl font-secondary"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#solutions"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-dark transition text-xl font-secondary"
              >
                Our Solutions
              </a>
            </li>

            <li>
              <button
                onClick={() => setIsAboutOpen(!isAboutOpen)}
                className="flex items-center  w-full text-dark transition text-xl font-secondary"
              >
                About
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`transition-transform duration-300 pl-5  ${
                    isAboutOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>

              {isAboutOpen && (
                <ul className="ml-4 mt-2 space-y-2 text-base bg-white rounded-md p-4">
                  <li>
                    <a
                      href="#about"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsAboutOpen(false);
                      }}
                      className="text-dark hover:text-blue-500 transition text-xl font-secondary"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#leadership"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsAboutOpen(false);
                      }}
                      className="text-dark hover:text-blue-500 transition text-xl font-secondary"
                    >
                      Leadership
                    </a>
                  </li>
                </ul>
              )}
            </li>
            <li>
              <a
                href="#products"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-dark transition text-xl font-secondary"
              >
                Our Products
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-dark transition text-xl font-secondary"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
