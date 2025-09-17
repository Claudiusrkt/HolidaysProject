
import { useEffect, useRef } from 'react';
import './App.scss'

function App() {
const me = useRef<SVGCircleElement | null>(null);
  useEffect(()=>{
      if(me.current){
        console.log("Je suis:",me.current);
        // me.current.style.fill="green";
      }
  },[]);

const left = () =>{
  // console.log("gauche");
    if(me.current){
      const cx = parseFloat(me.current.getAttribute("cx") || "0");
      if(cx==-35){
      me.current.setAttribute("cx", String(cx));
      }else if(cx>-35){
      me.current.setAttribute("cx", String(cx - 5));
      }
      console.log("cx:",cx)
  }
}

const right = () =>{
  // console.log("droite");
  if(me.current){
      const cx = parseFloat(me.current.getAttribute("cx") || "0");
      if(cx==135){
        me.current.setAttribute("cx", String(cx));
      }else if(cx<135){
      me.current.setAttribute("cx", String(cx + 5));
      }
      console.log("cx:",cx)
  }
}

const up = () =>{
//   console.log("haut");
  if(me.current){
      const cy = parseFloat(me.current.getAttribute("cy") || "0");
      if(cy==5){
        me.current.setAttribute("cy", String(cy));
      }else if(cy>5){
        me.current.setAttribute("cy", String(cy - 5));
      }
        console.log("cx:",cy)
    }
}

const down = () =>{
  // console.log("bas");
  if(me.current){
      const cy = parseFloat(me.current.getAttribute("cy") || "0");
      if(cy==95){
        me.current.setAttribute("cy", String(cy));
      }else if(cy<95){
        me.current.setAttribute("cy", String(cy + 5));
      }
      console.log("cx:",cy)
  }
}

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
        <div id="gameField">
          <svg id="me" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" >
            <circle cx="50" ref={me} cy="50" r="5" stroke="white" strokeWidth="1" fill="red" />
          </svg>
        </div>
        <div id="btns" className="position-absolute bottom-0 start-50 translate-middle-x">
          <div>
            <button className="position-absolute top-0 start-50 translate-middle-x" onMouseDown={up}><i className="bi bi-arrow-up"></i></button>
          </div>
          <div>
            <button className="position-absolute top-50 end-0 translate-middle-y" onMouseDown={right}><i className="bi bi-arrow-right"></i></button>
          </div>
          <div>
            <button className="position-absolute top-50 start-0 translate-middle-y" onMouseDown={left}><i className="bi bi-arrow-left"></i></button>
          </div>
          <div>
            <button className="position-absolute bottom-0 start-50 translate-middle-x" onMouseDown={down}><i className="bi bi-arrow-down"></i></button>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}
export default App
