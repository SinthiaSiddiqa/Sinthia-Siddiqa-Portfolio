import { Footer } from 'flowbite-react'
import React from 'react'
import { Link } from 'react-router-dom'
import { BsFacebook } from "react-icons/bs";
import { AiFillInstagram } from "react-icons/ai";
import { FaGithub } from "react-icons/fa";
import { FaDiscord } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";


function FooterComponent() {
  return (
    <Footer className='border-t-4 p-5 shadow-sm shadow-teal-500 border-teal-500'>
      <div className='w-full max-w-7xl mx-auto'>
        <div className='grid w-full justify-between sm:flex md:grid-cols-1'>
            <div className=''>
            <Link to="/" className='self-center whitespace-nowrap text-sm
              sm:text-xl font-semibold dark:text-white'>
              <span className='px-2 py-1  bg-gradient-to-r from-indigo-500 *:via-purple-500 
              to-pink-500 rounded-lg text-white' > JatioShongShod's </span>
              Blog
            </Link>
            </div>
            <div className='grid grid-cols-2 gap-8 sm:mt-4 sm:grid-cols-3 sm:gap-6 mt-5'>
              <div>
              <Footer.Title title='About'/>
              <Footer.LinkGroup col>
                <Footer.Link href='https://masudul.vercel.app/' target='_blank'
                rel='noopener noreferrer'>
                  Masudul Alalm 
                </Footer.Link>
                <Footer.Link >
                  <Link to="/about">
                  JatioShongShod
                  </Link>
                </Footer.Link>
              </Footer.LinkGroup>
              </div>
              <div>
              <Footer.Title title='Follow us'/>
              <Footer.LinkGroup col>
                <Footer.Link href='https://github.com/CaptainMASUD' target='_blank'
                rel='noopener noreferrer'>
                  Github
                </Footer.Link>
                <Footer.Link href='https://discord.gg/bFKWFbXgPZ' target='_blank'
                rel='noopener noreferrer' >
                  Discord
                </Footer.Link>
              </Footer.LinkGroup>
              </div>
              <div>
              <Footer.Title title='Legal'/>
              <Footer.LinkGroup col>
                <Footer.Link href='#'>
                  Privacy Policy
                </Footer.Link>
                <Footer.Link href='#' >
                  Terms &amp; Conditions
                </Footer.Link>
              </Footer.LinkGroup>
              </div>
            </div>
        </div>
        <Footer.Divider/>
        <div className='w-full sm:flex sm:items-center sm:justify-between'>
          <Footer.Copyright
           href='#'
           by='JatioShongShod'
           year={new Date().getFullYear()}
           />
           <div className='flex gap-6 sm:mt-2 mt-4 justify-center'>
            <Footer.Icon target='_blank' href='https://www.facebook.com/profile.php?id=100070944883833' icon={BsFacebook} />
            <Footer.Icon target='_blank' href='https://www.instagram.com/masud_zxr/profilecard/?igsh=MWVwejh4aXNjODFo' icon={AiFillInstagram} />
            <Footer.Icon target='_blank' href='https://github.com/CaptainMASUD' icon={FaGithub} />
            <Footer.Icon target='_blank' href='https://discord.gg/bFKWFbXgPZ' icon={FaDiscord} />
            <Footer.Icon target='_blank' href='https://bd.linkedin.com/in/masudul-alam-80459b233' icon={FaLinkedin} />
           </div>
        </div>
      </div>
    </Footer>
  )
}

export default FooterComponent
