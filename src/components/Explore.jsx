import React from 'react'
import { Link } from 'react-router-dom'

const Explore = () => {
  return (
    <section id="explore">
      <div class="container">
        <div class="row row__column">
          <h2>Explore more <span class="purple">Books</span></h2>
          <Link to="/books">
            <button class="btn">Browse books</button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Explore
