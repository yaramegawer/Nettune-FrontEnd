import React from "react";
import { Link } from "react-router-dom";
import movieImg1 from '../assets/Rectangle 6.png'
import movieImage2 from '../assets/image 23.png'
import movieImage3 from '../assets/Rectangle 12.png'
import playBtn from '../assets/playBtn.png'

const Home=()=>{
    return(
        <>
    
      <main>
        <section className="hero">
          <div className="left">
            <h1>Unlimited Entertatment</h1>
            <p className="subtext">
            Find movies you will enjoy without the hassle
              Stream the latest blockbusters, timeless classics, and hidden gems. No ads, no limits just
              pure entertainment tailored to you.
            </p>
            <div className="cta">
             <Link to="/movies"> <button type="button" className="btn-primary">Start watching </button></Link>
              <Link to="/movies" className="btn-secondary">Browse catalog</Link>
            </div>
          </div>
          <div className="right">
            <div className="poster-stack">
              <div className="poster-1">
                <img src={movieImg1} alt='Featured movie' />
                <Link to="/movies"><button className="play-btn" aria-label="Play trailer" type="button">
                  <img src={playBtn} alt="" />
                </button></Link>
              </div>
              <img className="poster poster-2" src={movieImage2} alt='Secondary movie' />
              <img className="poster poster-3" src={movieImage3} alt='Tertiary movie' />
            </div>
          </div>
        </section>


      </main>
      </>
    )
}

export default Home