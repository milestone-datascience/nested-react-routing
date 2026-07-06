// import { useState } from 'react'

import { Routes, Route } from 'react-router'
import { Home } from './pages/Home.jsx'
import { About } from './pages/About.jsx'
import { Courses } from './pages/Courses.jsx'
import { Contact } from './pages/Contact.jsx'
import { CoursePage } from './pages/CoursePage.jsx'
import { Movies } from './pages/Movies.jsx'
import { Navbar } from './utils/Navbar.jsx'
import { Footer } from './utils/Footer.jsx'
import { PageNotFound } from './pages/PageNotFound.jsx'
import { MoviesDetails } from './pages/MoviesDetails.jsx'

function App() {

  return (
    <div className='app'>
      {/* <Navbar /> */}
      <Routes className="main">
        <Route element={<Navbar />}>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/movies/:id' element={<MoviesDetails />} />
        </Route>

        <Route path='/courses' element={<Courses />} >
          <Route index element={<CoursePage heading="Python Programming Mastery"
            detail="Learn Python from fundamentals to advanced concepts including variables, data types, loops, functions, OOP, file handling, and libraries like NumPy and Pandas. This course also introduces data analysis and basic machine learning concepts." image="https://images.unsplash.com/photo-1526378722484-bd91ca387e72" />} />

          <Route path='java' element={<CoursePage heading="Complete Java Development Course"
            detail="Master Java programming with core concepts such as OOP, exception handling, collections, multithreading, and JDBC. This course prepares you for backend development and enterprise-level application development." image="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" />} />

          <Route path='javascript' element={<CoursePage heading="Modern JavaScript & Web Development"
            detail="Understand JavaScript from basics to advanced ES6+ concepts. Learn DOM manipulation, asynchronous programming, APIs, and build dynamic web applications using modern JavaScript practices." image="https://images.unsplash.com/photo-1555066931-4365d14bab8c" />} />

          <Route path='html-css' element={<CoursePage heading="HTML & CSS Web Design Fundamentals"
            detail="Build beautiful and responsive websites using HTML5 and CSS3. Learn layouts, Flexbox, Grid, responsive design, animations, and best practices for modern web UI development." image="https://images.unsplash.com/photo-1498050108023-c5249f4df085" />} />
        </ Route>
        <Route path='/movies' element={<Movies />} />
        <Route path='/*' element={<PageNotFound />} />
        {/* <Route path='/*' element={<Home />} /> */}
      </Routes>
      <Footer />
    </div>
  )
}

export default App
