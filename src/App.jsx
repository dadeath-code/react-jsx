import React from 'react'
import NavigationBar from './components/NavigationBar'
import Products from './components/Products'

const App = () => {
  return (
    <>
    <header>
      <NavigationBar /> 
    </header>

    
    
    <main className='container mt-5 d-flex justify-content-around flex-gap-3 flex-row flex-wrap'>
      <Products />
      <Products />
      <Products />
    </main>
    </>
  )
}

export default App