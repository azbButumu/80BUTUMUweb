import './aboutrole.css'
import { abouttext } from '../assets/abouttext'
import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
export default function Aboutrole(){
    const [pointposition, pointlocate] = useState(0);
    const target = useRef(null);

    
    const scroll = () => {
        if(target.current){
            var tagretpoint = target.current.offsetTop;
              window.scrollBy({
              top:-(tagretpoint-window.innerHeight*2.0),
              behavior: 'smooth'
            })
        }
       pointlocate(  (pointposition) => pointposition + 1)
       
    }
    console.log(pointposition);
    return( <div className='totalline' ref={target}>
    <div className="linechart">
        <div className='line'>
            </div>
            <div className="pointsummer"></div>
            <div className={pointposition%7==0 ? "pointsummer1":(pointposition==1 ? "pointsummer1last":'')}></div>
            <div className="point2"></div>
            <div className={pointposition%7==1 ? "point21":(pointposition==2 ? "point21last":'')}></div>
            <div className="pointwinter"></div>
            <div className={pointposition%7==2 ? "pointwinter1":(pointposition==3 ? "pointwinter1last":'')}></div>
            <div className="point3"></div>
            <div className={pointposition%7==3 ? "point31":(pointposition==4 ? "point31last":'')}></div>
            <div className="pointspring"></div>
            <div className={pointposition%7==4 ? "pointspring1":(pointposition==5 ? "pointspring1last":'')}></div>
            <div className="pointjustbefore"></div>
            <div className={pointposition%7==5 ? "pointjustbefore1":(pointposition==6 ? "pointjustbefore1last":'')}></div>
            <div className="pointgoal"></div>
            <div className={pointposition%7==6 ? "pointgoal1":(pointposition==0 ? "pointgoal1last":'')}></div>

            <motion.div 
              className='line1'
              initial={{clipPath: 'inset(0% 100% 0 0)'}}
              animate={{clipPath: 'inset(0% 0% 0 0)'}}
              transition={{duration: 0.5, delay:1.0, }}
              ></motion.div>
              
            <motion.div 
              className='line2'
              initial={{clipPath: 'inset(100% 100% 0 0)'}}
              animate={{clipPath: 'inset(0% 0% 0% 0%)'}}
              transition={{duration: 0.4, delay:1.5}}
              ></motion.div>
            
           
          <p className="titl">夏期間</p>
          <p className='summer'>{abouttext.textsummer}</p>
          <img alt="仮画像" src = "IMG_2014.jpeg" className='imageS1'></img>
          <p className="next" onClick={scroll}>NEXT→</p>
            </div>

             </div>

)
}