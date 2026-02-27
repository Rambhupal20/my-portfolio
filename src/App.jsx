import React from 'react'
import Header from "./Components/Header";
import Name from './Components/Name'
import About from './Components/About'
import Skills from './Components/Skills'
import Projects from './Components/Projects'
import Contact from './Components/Contact'

const App = () => {
  return (
    <>
      <Header />
      {/* Each section gets an ID that matches the Header links */}
      <section id="home"><Name /></section>
      <section id="about"><About /></section>
      <section id="skills"><Skills /></section>
      <section id="projects"><Projects /></section>
      <section id="contact"><Contact /></section>
    </>
  )
}

export default App