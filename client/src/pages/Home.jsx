import React from 'react'
import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import Testimonials from '../components/home/Testimonials';
import Cta from '../components/home/Cta';
import Footer from '../components/home/Footer';

const Home = () => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  return (
   <div>
    <Hero/>
    <Features/>
    <Testimonials/>
    <Cta/>
    <Footer/>
   </div>
  )
}

export default Home;
