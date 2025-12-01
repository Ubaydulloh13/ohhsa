import React from 'react'
import "./App.css"
export default function App() {
  return (
    <div>

      <header>
        <div className="container">
          <h1>GREENMIND</h1>
          <nav>
            <ul>
              <li><a href="">Home</a></li>
              <li><a href="">Home</a></li>
              <li><a href="">Home</a></li>
            </ul>
          </nav>

          <div className='h'>
            <p><i class="fa-solid fa-cart-shopping"></i></p>
            <p><i class="fa-solid fa-user"></i></p>
          </div>
        </div>
      </header>
      <main className='container'>
        <section className='hero'>
          <div className="box">
            <div className="text">
              <h1>Buy your <br /> dream plants</h1>
              <div className="hg">
                <div className="g">
                  <h2>50+</h2>
                  <p>Plant Species</p>
                </div>
                <div className="hgr">
                  <h2>100+</h2>
                  <p>Customers</p>
                </div>
              </div>
              <input type="text" placeholder='What are you looking for?' />
            </div>
            <img src="5.png" alt="dsf " />
          </div>
        </section>
        <section className='hero1'>
          <div className="ota">
            <div className="yozuv-card">
              <h2>Best Selling <br /> Plants</h2>
              <p>Easiest way to <br /> healthy life by buying <br /> your favorite plants </p>
              <button className='btn'>See more -</button>
            </div>
            <div className="card">
              <img src="7.png" alt="asfd" />
              <h2>Natural Plants</h2>
              <p>₱ 3,500.00</p>
            </div>
            <div className="card">
              <img src="7.png" alt="asfd" />
              <h2>Natural Plants</h2>
              <p>₱ 3,500.00</p>
            </div>
            <div className="card">
              <img src="7.png" alt="asfd" />
              <h2>Natural Plants</h2>
              <p>₱ 3,500.00</p>
            </div>

          </div>


        </section>
        <section className='hero2'>
          <h2>About us</h2>
          <p>Order now and appreciate the beauty of nature</p>
          <div className="ota">
            <div className="card1">
              <img src="u.png" alt="sdf" />
              <p>we offer many different types of products <br /> with fewer variations in each category.</p>
            </div>
             <div className="card1">
              <img src="u.png" alt="sdf" />
              <p>we offer many different types of products <br /> with fewer variations in each category.</p>
            </div>
             <div className="card1">
              <img src="u.png" alt="sdf" />
              <p>we offer many different types of products <br /> with fewer variations in each category.</p>
            </div>
          </div>
        </section>
        <section>
          
        </section>
        <section className='hero2'>
              <h2>Categories</h2>
              <p>Find what you are looking for</p>
              <div className="box1">
                <div className="ota">
                  <div className="card2">
                    <img src="salom.png" alt="sdg" />
                  </div>
                  <div className="card2">
                    <img src="salom.png" alt="sdg" />
                  </div>
                  <div className="card2">
                    <img src="salom.png" alt="sdg" />
                  </div>
                </div>
                <button className='btn'>Explore</button>
              </div>
        </section>
        <footer>
          <img src="./Footer.png" alt="sadf" />
        </footer>
      </main>

    </div>
  )
}

