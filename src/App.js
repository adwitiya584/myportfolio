import React from "react";
import profilePic from "./mohitimage.jpg";
import './App.css';


export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white antialiased">
      {/* HEADER */}
      <header className="max-w-6xl mx-auto p-6 flex flex-col md:flex-row items-center justify-between bg-gray-950 rounded-2xl shadow-lg mt-4">
        <div>
          <h1 className="text-3xl font-bold text-indigo-400">Mohit Pandey</h1>
          <p className="text-sm mt-1 text-gray-300">
            Software Engineer • Java | Spring Boot | React.js
          </p>
        </div>
        <nav className="text-sm mt-4 md:mt-0">
          <a href="#projects" className="mr-4 hover:text-indigo-400">
            Projects
          </a>
          <a href="#experience" className="mr-4 hover:text-indigo-400">
            Experience
          </a>
          <a href="#contact" className="hover:text-indigo-400">
            Contact
          </a>
        </nav>
      </header>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="max-w-6xl mx-auto mt-10 bg-gradient-to-br from-indigo-900 via-purple-900 to-black rounded-2xl p-8 shadow-xl"
      >
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-2/3">
            <h2 className="text-2xl font-semibold text-indigo-300">About Me</h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-200">
              Results-driven Software Engineer experienced in building payment
              gateway APIs and full-stack applications. Strong in Java, Spring
              Boot, and React.js. I build scalable, secure services and ship
              quality software with cloud deployments (Docker, AWS).
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex justify-center md:justify-end w-full md:w-1/3">
            <img
              src={profilePic}
              alt="Mohit Pandey"
              className="w-36 h-36 rounded-full object-cover shadow-lg border-4 border-indigo-500"
            />
          </div>
        </div>

        <div className="mt-8">
          <h3 className="font-semibold text-indigo-300">Core Strengths</h3>
          <ul className="mt-3 grid grid-cols-2 md:grid-cols-3 gap-2 text-sm text-gray-200">
            <li>Java, Spring Boot</li>
            <li>React.js, Tailwind CSS</li>
            <li>REST APIs, Microservices</li>
            <li>MySQL, PostgreSQL</li>
            <li>Docker, AWS, CI/CD</li>
            <li>Unit & Integration Testing</li>
          </ul>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="max-w-6xl mx-auto mt-10 bg-gradient-to-br from-blue-900 via-indigo-800 to-black rounded-2xl p-8 shadow-xl"
      >
        <h3 className="text-2xl font-semibold text-indigo-300">Projects</h3>

        {/* Loan API Integration */}
        <article className="mt-6 p-5 bg-gray-900 rounded-xl shadow-md">
          <h4 className="font-semibold text-lg">Loan API Integration</h4>
          <p className="text-sm mt-1 text-gray-300">Java, Spring Boot</p>
          <p className="mt-2 text-sm leading-relaxed text-gray-200">
            Backend service integrating and processing loan APIs with optimized
            microservice design using Spring Boot and REST APIs.
          </p>
          <a
            href="https://github.com/adwitiya584/loanapi-assignment"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 text-xs underline mt-2 inline-block"
          >
            GitHub →
          </a>
        </article>

        {/* ZoomBike */}
        <article className="mt-6 p-5 bg-gray-900 rounded-xl shadow-md">
          <h4 className="font-semibold text-lg">
            ZoomBike — Online Bike Rental System
          </h4>
          <p className="text-sm mt-1 text-gray-300">
            React.js, Spring Boot, Microservices, Docker, AWS
          </p>
          <p className="mt-2 text-sm leading-relaxed text-gray-200">
            Full-stack rental platform with authentication, booking & filtering.
            Built with microservices and deployed on AWS using Docker.
          </p>
          <div className="mt-2 space-x-3 text-xs">
            <a
              href="https://github.com/adwitiya584/ZoomBike-Frontend"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-indigo-400"
            >
              Frontend →
            </a>
            <a
              href="https://github.com/adwitiya584/ZoomBike-Backend"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-indigo-400"
            >
              Backend →
            </a>
          </div>
        </article>

        {/* E-Commerce */}
        <article className="mt-6 p-5 bg-gray-900 rounded-xl shadow-md">
          <h4 className="font-semibold text-lg">E-Commerce Web App</h4>
          <p className="text-sm mt-1 text-gray-300">
            Java, Spring Boot, React.js, SQL, Docker, AWS
          </p>
          <p className="mt-2 text-sm leading-relaxed text-gray-200">
            Product listings, cart, checkout with CI/CD pipelines & cloud
            hosting.
          </p>
          <a
            href="https://github.com/adwitiya584/Ecommerce-App"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 text-xs underline mt-2 inline-block"
          >
            GitHub →
          </a>
        </article>

        {/* Online Banking */}
        <article className="mt-6 p-5 bg-gray-900 rounded-xl shadow-md">
          <h4 className="font-semibold text-lg">Online Banking Application</h4>
          <p className="text-sm mt-1 text-gray-300">
            Java, Spring Boot, React.js, MySQL, Docker, AWS
          </p>
          <p className="mt-2 text-sm leading-relaxed text-gray-200">
            Secure system with JWT authentication, transaction management &
            cloud deployment.
          </p>
          <a
            href="https://github.com/adwitiya584/Online-Banking-App"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 text-xs underline mt-2 inline-block"
          >
            GitHub →
          </a>
        </article>

        {/* Vedas Chat App */}
        <article className="mt-6 p-5 bg-gray-900 rounded-xl shadow-md">
          <h4 className="font-semibold text-lg">Vedas Chat App</h4>
          <p className="text-sm mt-1 text-gray-300">
            HTML, CSS, JavaScript (Realtime Chat)
          </p>
          <p className="mt-2 text-sm leading-relaxed text-gray-200">
            A lightweight real-time chat web application built using pure JS,
            featuring custom user creation and fast UI interactions.
          </p>
          <a
            href="https://github.com/adwitiya584/vedas-chat-app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 text-xs underline mt-2 inline-block"
          >
            GitHub →
          </a>
        </article>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="max-w-6xl mx-auto mt-10 mb-10 bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-2xl p-8 shadow-xl text-center"
      >
        <h3 className="text-2xl font-semibold text-indigo-300 mb-6">Contact</h3>
        <p className="text-gray-300 mb-4 text-lg">
          Let’s connect! I’d love to collaborate or discuss new opportunities.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
          <a
            href="tel:+919111113991"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl shadow-md transition"
          >
            📞 Call Me
          </a>
          <a
            href="mailto:mohitppandey098@gmail.com"
            className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-xl shadow-md transition"
          >
            ✉️ Send Email
          </a>
          <a
            href="https://linkedin.com/in/mohitpandey584"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl shadow-md transition"
          >
            🔗 LinkedIn
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-xs text-gray-400 pb-6">
        © {new Date().getFullYear()} Mohit Pandey — Built with Java, Spring Boot & React.js
      </footer>
    </div>
  );
}