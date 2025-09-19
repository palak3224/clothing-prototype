import React from 'react'
import Home from '../Home'
import CanvasModel from '../../canvas'
import Customizer from '../Customizer'
import AnimeProductSection from '../AnimeProductSection'
import ThreeImageColumns from './ThreeImageColumns'

const Main = () => {
  return (
    <>
        <main className="app transition-all ease-in">
      <Home />
      <CanvasModel />
      {/* <Customizer /> */}
    </main>

    <ThreeImageColumns />
    <AnimeProductSection />
    </>
  )
}

export default Main