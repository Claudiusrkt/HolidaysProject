// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.scss'

function App() {
  return (
    <>
    <div>
      <div className="border-start border-bottom bg-body-secondary shadow p-3 mb-5 bg-body-tertiary rounded">
        Jeu video 
      </div>
      <div className="position-absolute border" id="gameBlock">
        <div id="info">
          Essayer d'eviter les obstacles
        </div>
        <div id="btns" className="position-absolute bottom-0 start-50 translate-middle-x">
          <div>
            <button className="position-absolute top-0 start-50 translate-middle-x" onClick={up}><i className="bi bi-arrow-up"></i></button>
          </div>
          <div>
            <button className="position-absolute top-50 end-0 translate-middle-y" onClick={right}><i className="bi bi-arrow-right"></i></button>
          </div>
          <div>
            <button className="position-absolute top-50 start-0 translate-middle-y" onClick={left}><i className="bi bi-arrow-left"></i></button>
          </div>
          <div>
            <button className="position-absolute bottom-0 start-50 translate-middle-x" onClick={down}><i className="bi bi-arrow-down"></i></button>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

function left(){
  // alert("gauche");
  console.log("gauche")
}

function right(){
  // alert("droite");
  console.log("droite");
}

function up(){
  // alert("haut");
  console.log("haut");
}

function down(){
  // alert("bas");
  console.log("bas");
}

export default App
