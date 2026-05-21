import { Link } from 'react-router-dom'
import hero from '../assets/Learning languages-bro 1.png'
import skill1 from '../assets/House bookshelves-bro 1.png'
import skill2 from '../assets/Typewriter-bro 1.png'
import skill3 from '../assets/talking.png'
import skill4 from '../assets/Podcast audience-bro 1.png'
import pricing1 from '../assets/Business competition-bro 1.png'
import pricing2 from '../assets/Online test-bro 1.png'
import pricing3 from '../assets/Webinar-bro 2.png'
import plane from '../assets/plane.png'

export default function Home() {
  return (
    <main>
  
    <section className="min-h-[calc(100vh-80px)] flex items-center bg-white px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        
        <div className="space-y-10 order-2 lg:order-1">
          <div className="relative inline-block">
            <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-bold text-gray-950 leading-[1.15] tracking-tight">
              Learn <br />
              Any Foreign <br />
              Language
            </h1>
            <div className="absolute top-16 right-[-50px] hidden sm:block">
              <svg className="w-10 h-10 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 
                3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 
                0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-
                .548-.547z" />
              </svg>
            </div>
          </div>

          <p className="text-[19px] text-gray-400 font-normal leading-relaxed max-w-md">
            With our teachers who write a program for each student, you will be able to make your first sketch after the first lesson.
          </p>

          <div>
            <button className="bg-[#263238] text-white px-12 py-4 text-xl font-medium tracking-wide hover:bg-gray-800 transition rounded-[14px]">
              Get started
            </button>
          </div>
        </div>

        <div className="w-full flex justify-center lg:justify-end order-1 lg:order-2">
          <img 
            src={hero} 
            alt="Language learning illustration" 
            className="w-full max-w-[580px] h-auto object-contain" 
          />
        </div>

      </div>
    </section>


      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
  <div className="max-w-7xl mx-auto">
    
    <h2 className="text-[42px] font-bold text-gray-950 text-center mb-20 tracking-tight">
      Skills
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      
      <div className="bg-[#f8f9fa] p-10 rounded-[20px] flex flex-col justify-between lg:row-span-2">
        <div>
          <div className="w-full flex justify-center mb-8">
            <img src={skill1} alt="Speaking" className="h-56 object-contain" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Speaking</h3>
          <p className="text-[15px] text-gray-400 font-normal leading-relaxed mb-4">
            Improve your English skills and confidence. Live classes and interactive lessons online. 20% extra free for a limited time only.
          </p>
          <p className="text-[15px] text-gray-400 font-normal leading-relaxed mb-8">
            Learn English online and improve your skills through our high-quality courses and resources – all designed for adult language learners.
          </p>
        </div>
        <button className="w-40 bg-[#263238] text-white py-3 px-6 text-[15px] font-medium rounded-[10px] hover:bg-gray-800 transition">
          Learn more
        </button>
      </div>

    
      <div className="bg-[#f8f9fa] p-8 rounded-[20px] flex flex-col justify-between">
        <div>
          <div className="w-full flex justify-center mb-6">
            <img src={skill2} alt="Writing" className="h-44 object-contain" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Writing</h3>
          <p className="text-[15px] text-gray-400 font-normal leading-relaxed mb-6">
            One of the most important and extensive areas of natural science, the science that studies substances, also their composition.
          </p>
        </div>
        <button className="w-40 bg-[#263238] text-white py-3 px-6 text-[15px] font-medium rounded-[10px] hover:bg-gray-800 transition">
          Learn more
        </button>
      </div>

      
      <div className="bg-[#f8f9fa] p-8 rounded-[20px] flex flex-col justify-between">
        <div>
          <div className="w-full flex justify-center mb-6">
            <img src={skill3} alt="Reading" className="h-44 object-contain" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Reading</h3>
          <p className="text-[15px] text-gray-400 font-normal leading-relaxed mb-6">
            perception and response actions of the user resulting from the use and/or upcoming use of the product, system or service
          </p>
        </div>
        <button className="w-40 bg-[#263238] text-white py-3 px-6 text-[15px] font-medium rounded-[10px] hover:bg-gray-800 transition">
          Learn more
        </button>
      </div>

      
      <div className="bg-[#f8f9fa] p-8 rounded-[20px] flex flex-col md:flex-row items-center justify-between gap-6 lg:col-span-2">
        <div className="flex flex-col justify-between h-full space-y-4 max-w-md">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Listening</h3>
            <p className="text-[15px] text-gray-400 font-normal leading-relaxed">
              Here you can find activities to practise your listening skills. Listening will help you to improve your understanding
            </p>
          </div>
          <button className="w-40 bg-[#263238] text-white py-3 px-6 text-[15px] font-medium rounded-[10px] hover:bg-gray-800 transition">
            Learn more
          </button>
        </div>
        <div className="w-full md:w-auto flex justify-center">
          <img src={skill4} alt="Listening" className="h-44 object-contain" />
        </div>
      </div>

    </div>
  </div>
</section>



    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
  <div className="max-w-7xl mx-auto">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      
      <div className="space-y-10 order-2 lg:order-1">
        <h2 className="text-[42px] font-bold text-gray-950 tracking-tight">
          About Us
        </h2>
        
        <p className="text-[17px] text-gray-400 font-normal leading-relaxed max-w-xl">
          The model offers a framework for discussing problems related to the user's 
          experience, as well as possible ways and means of solving them. Application 
          development begins at the top level (strategy), where the future software 
          product is described quite abstractly from the point of view of the 
          expectations of both users and the customer.
        </p>

        <div className="grid grid-cols-3 gap-6 pt-4">
          <div className="space-y-2">
            <p className="text-5xl font-bold text-[#263238]">800</p>
            <p className="text-[15px] text-gray-400 font-normal">Pupils</p>
          </div>
          <div className="space-y-2">
            <p className="text-5xl font-bold text-[#263238]">18</p>
            <p className="text-[15px] text-gray-400 font-normal">Teachers</p>
          </div>
          <div className="space-y-2">
            <p className="text-5xl font-bold text-[#263238]">6</p>
            <p className="text-[15px] text-gray-400 font-normal">Foreign languages</p>
          </div>
        </div>
      </div>

      <div className="w-full flex justify-center lg:justify-end order-1 lg:order-2">
        <img 
          src={pricing1} 
          alt="About us illustration" 
          className="w-full max-w-[550px] h-auto object-contain" 
        />
      </div>

    </div>
  </div>
</section>


      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
  <div className="max-w-7xl mx-auto">
    
    <h2 className="text-[42px] font-bold text-gray-950 text-center mb-20 tracking-tight">
      Pricing
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
      
      <div className="flex flex-col justify-between">
        <div>
          <div className="w-full flex justify-center mb-8">
            <img src={pricing1} alt="Self-study online course" className="h-56 object-contain" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Self-study online course</h3>
          <p className="text-[16px] text-gray-400 font-normal leading-relaxed mb-8">
            Start learning English online in live classes with qualified EC teachers and students from all over the world.
          </p>
        </div>
        <div className="bg-[#f8f9fa] inline-block self-start px-4 py-2.5 rounded-sm">
          <span className="text-xl font-bold text-gray-900">£5.99</span>
          <span className="text-[14px] text-gray-400 font-normal ml-1">per month</span>
        </div>
      </div>

      <div className="flex flex-col justify-between">
        <div>
          <div className="w-full flex justify-center mb-8">
            <img src={pricing2} alt="Live online classes" className="h-56 object-contain" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Live online classes</h3>
          <p className="text-[16px] text-gray-400 font-normal leading-relaxed mb-8">
            Interactive group classes with expert teachers. Free 7-day trial
          </p>
        </div>
        <div className="bg-[#f8f9fa] inline-block self-start px-4 py-2.5 rounded-sm">
          <span className="text-xl font-bold text-gray-900">£12.99</span>
          <span className="text-[14px] text-gray-400 font-normal ml-1">per month</span>
        </div>
      </div>

      <div className="flex flex-col justify-between">
        <div>
          <div className="w-full flex justify-center mb-8">
            <img src={pricing3} alt="Personal Tuition" className="h-56 object-contain" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Personal Tuition</h3>
          <p className="text-[16px] text-gray-400 font-normal leading-relaxed mb-8">
            Online one-to-one English tutoring – enjoy our first session for only $1
          </p>
        </div>
        <div className="bg-[#f8f9fa] inline-block self-start px-4 py-2.5 rounded-sm">
          <span className="text-xl font-bold text-gray-900">£20.99</span>
          <span className="text-[14px] text-gray-400 font-normal ml-1">per month</span>
        </div>
      </div>

    </div>
  </div>
</section>


    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
  <div className="max-w-7xl mx-auto">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      
      <div className="w-full flex justify-center lg:justify-start">
        <img 
          src={plane} 
          alt="Contact us illustration" 
          className="w-full max-w-[480px] h-auto object-contain" 
        />
      </div>

      <div className="space-y-8">
        <h2 className="text-[42px] font-bold text-gray-950 tracking-tight">
          Contact Us
        </h2>
        
        <p className="text-[17px] text-gray-400 font-normal leading-relaxed max-w-xl">
          Discover your current English level by taking our free online English test.Sign up to our newsletter for learning tips and free resources
        </p>

        <div className="flex flex-col sm:flex-row gap-4 max-w-xl">
          <input
            type="email"
            placeholder="Enter Your E-mail"
            className="flex-1 px-6 py-4 border border-gray-300 rounded-[10px] text-[15px] focus:outline-none placeholder-gray-300"
          />
          <button className="bg-[#263238] text-white px-10 py-4 text-[16px] font-medium tracking-wide hover:bg-gray-800 transition rounded-[10px]">
            Subscribe
          </button>
        </div>
      </div>

    </div>
  </div>
</section>



<footer className="bg-white pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
  <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
    
    <div className="text-2xl font-semibold text-gray-900 tracking-tight">
      Brit<span className="text-gray-400 font-normal">lex</span>
    </div>

    <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 text-[16px] text-gray-400 font-normal">
      <a href="/terms" className="hover:text-gray-600 transition">Terms and Conditions</a>
      <span className="text-gray-300">•</span>
      <a href="/privacy" className="hover:text-gray-600 transition">Privacy Policy</a>
      <span className="text-gray-300">•</span>
      <a href="/cookie" className="hover:text-gray-600 transition">Cookie Policy</a>
    </div>

  </div>
</footer>

    </main>
  )
}
