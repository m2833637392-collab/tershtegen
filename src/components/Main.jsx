import React from 'react'
import "./main.css"
function Main() {
  return (
    <div>
      <main className='container'>
        <section className='hero'>
          <div className="text">
            <h1>Dive into Delights <br /> Of Delectable <span>Food</span></h1>
            <p>Where Each Plate Weaves a Story of Culinary <br /> Mastery and Passionate Craftsmanship</p>
            <div className="btn_div">
              <button className='btn1'>Explore Menu</button>
              <button className='btn2'>Book a Table</button>
            </div>
          </div>
          <img src="[removal 1(3).png" alt="daw" />
        </section>
        <section className='hero1'>
        <h4>Customer Favorites</h4>       
         <h4>Popular Categories</h4>     
        </section>
      </main>
    </div>
  )
}

export default Main
