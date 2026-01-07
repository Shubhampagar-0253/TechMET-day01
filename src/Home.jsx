import React from 'react'
import img2 from './assets/img2.png'
import icon1 from './assets/icon1.png'
import icon2 from './assets/icon2.png'
import icon3 from './assets/icon3.png'
import icon4 from './assets/icon4.png'
import icon5 from './assets/icon5.png'
import icon6 from './assets/icon6.png'
import img3 from './assets/img3.png'
import img4 from './assets/img4.png'
import './Home.css'
const Home = () => {
  return (
   <> 
    <div className="Home">
        <div className="left">
            <h1>Virtual healthcare 
            for you</h1>
            <p>Trafalgar provides progressive, and affordable 
            healthcare, accessible on mobile and online 
            for everyone</p>
            <button>Consult today</button>
        </div>
        <div className="right">
            <img src={img2} alt="" />
        </div>

    </div>
   <div className="services">
  <h2>Our services</h2>
  <p className="services-desc">
    We provide to you the best choiches for you. Adjust it to your health needs and make sure your undergo treatment with our highly qualified doctors you can consult with us which type of service is suitable for your health
  </p>

  <div className="service-grid">
    <div className="card">
      <img src={icon1} alt="" />
      <h3>Search doctor</h3>
      <p>Choose your doctor from thousands of specialists.</p>
    </div>

    <div className="card active">
      <img src={icon2} alt="" />
      <h3>Online pharmacy</h3>
      <p>Buy medicines with a simple delivery system.</p>
    </div>

    <div className="card">
      <img src={icon3} alt="" />
      <h3>Consultation</h3>
      <p>Free consultation with trusted doctors.</p>
    </div>

    <div className="card">
      <img src={icon4} alt="" />
      <h3>Details info</h3>
      <p>Get best recommendations and details.</p>
    </div>

    <div className="card">
      <img src={icon5} alt="" />
      <h3>Emergency care</h3>
      <p>24/7 urgent care for family.</p>
    </div>

    <div className="card">
      <img src={icon6} alt="" />
      <h3>Tracking</h3>
      <p>Track medical history and health data.</p>
    </div>
  </div>

  <button className="learn-btn">Learn more</button>
</div>


<div className="lead">
     <div className="left">
            <h1>Leading healthcare providers</h1>
            <p>Trafalgar provides progressive, and affordable healthcare, accessible on mobile and online for everyone. To us, it’s not just work. We take pride 
in the solutions we deliver</p>
            <button>Learn more</button>
        </div>
        <div className="right">
            <img src={img3} alt="" />
        </div>
    </div>

<div className="download">
    <div className="left">
            <img src={img4} alt="" />
        </div>
     <div className="right">
            <h1>Download our 
mobile apps</h1>
            <p>Our dedicated patient engagement app and 
web portal allow you to access information instantaneously (no tedeous form, long calls, 
or administrative hassle) and securely</p>
            <button>Download </button>
        </div>
    </div>

   </>
  )
}
export default Home