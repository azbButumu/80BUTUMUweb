import './aboutrole.css'
import { abouttext } from '../assets/abouttext'
import { easeOut, motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { Splide, SplideSlide } from '@splidejs/react-splide';
export default function Aboutrole(){
    const [pointposition, pointlocate] = useState(0);
    const target = useRef(null);
    const line1position = [0.025,0.157,0.295,0.37,0.465,0.525,0.565];
    const line2position = [5.25,13,26,32.7,41.7,47.7,51.7];
    const line2degree = [30,-30,-40,-50,-60,-60,-60];
    const line2left = [27.8,27.8,27,25.6,24.3,24.3,24.3]
    const scroll = () => {
        if(target.current){
            var tagretpoint = target.current.offsetTop;
              window.scrollBy({
              top:-(tagretpoint+window.innerHeight*0.9),
              behavior: 'smooth'
            })
        }
       pointlocate(  (pointposition) => pointposition + 1)
       
    }
    const position = pointposition%7
    const pos = position+10
    const posi = position+19
    const posii = position+24
    const posiii = position+30
    const posit = position+16
    return( <div className='totalline'>
    <div className="linechart" >
        <div className='line'ref={target}>
            </div>
            <div className="pointsummer" ><p className='may'>五月</p></div>
            <div className={position==0 ? "pointsummer1":(position==1 ? "pointsummer1last":'')}></div>
            <div className="point2"></div>
            <div className={position==1 ? "point21":(position==2 ? "point21last":'')}></div>
            <div className="pointwinter"></div>
            <div className={position==2 ? "pointwinter1":(position==3 ? "pointwinter1last":'')}></div>
            <div className="point3"></div>
            <div className={position==3 ? "point31":(position==4 ? "point31last":'')}></div>
            <div className="pointspring"></div>
            <div className={position==4 ? "pointspring1":(position==5 ? "pointspring1last":'')}></div>
            <div className="pointjustbefore"></div>
            <div className={position==5 ? "pointjustbefore1":(position==6 ? "pointjustbefore1last":'')}></div>
            <div className="pointgoal"></div>
            <div className={position==6 ? "pointgoal1":(position==0&&pointposition/2!=0 ? "pointgoal1last":'')}></div>

            <motion.div 
              className='line1'
              key={position}
              initial={{clipPath: 'inset(0% 100% 0 0)'}}
              animate={{clipPath: 'inset(0% 0% 0 0)'}}
              transition={{duration: 0.5, delay:1.0}}
              style={{
                top:window.innerHeight*line1position[position],
              }}
              ></motion.div>
              
            <motion.div 
              className='line2'
              key={pos}
              initial={{clipPath: 'inset(100% 100% 0 0)'}}
              animate={{clipPath: 'inset(0% 0% 0% 0%)'}}
              transition={{duration: 0.4, delay:1.5}}
              style={{
                top:line2position[position]+"vh",
                left:line2left[position]+"vw",
                rotate:line2degree[position],
              }}
              ></motion.div>
            
          <motion.p 
           className="titlsummer"
           key={posit}
           initial={{opacity:0.0}}
           animate={{opacity:1.0}}
           transition={{duration: 0.4, delay:2.0}}
           >
            {position==0 && "夏期間"}
            {position==1 && "二学期"}
            {position==2 && "冬期間"}
            {position==3 && "三学期"}
            {position==4 && "晴期間"}
            {position==5 && "直前期"}
            {position==6 && "文化祭"}
            </motion.p>
          
          <motion.p 
           className='section1'
           key={posi}
           initial={{opacity:0.0}}
           animate={{opacity:1.0}}
           transition={{duration: 0.4, delay:2.0,function: easeOut}}
           >
            {position==0 ? abouttext.textsummer:abouttext.none}
            {position==1 ? abouttext.text2nd:abouttext.none}
            {position==2 ? abouttext.textwinter:abouttext.none}
            {position==3 ? abouttext.text3rd:abouttext.none}
            {position==4 ? abouttext.textspring:abouttext.none}
            {position==5 ? abouttext.textjustbefore:abouttext.none}
            {position==6 ? abouttext.textgoal:abouttext.none}
          </motion.p>
          {position==0 && <img alt="仮画像" src = "IMG_2014.jpeg" className='imageS1'></img>}
          {position==0 && <img alt="仮画像" src = "IMG_2014.jpeg" className='imageS2'></img>}
          {position==0 && <Splide
              className='slider2'
              aria-label="スライダー１"
              options={{
                autoplay: false,
                perPage:1,
                type:'slide',
                arrows: true,
              }}
           >
          <SplideSlide>
            <img src = "IMG_2014.jpeg" className='sliderp2'></img>
            <p className='slidertext1'>ボドゲを楽しむ物無員。物無員は旅行に行くと部員で固まってトランプをしています。</p>
          </SplideSlide>
          <SplideSlide>
            <img src = "IMG_2014.jpeg" className='sliderp2'></img>
            <p className='slidertext1'>ゲーム制作用のソフトの講座を受けています。この他にも、展示物である中一ゲーの開発に重きを置いた講座もあります。</p>
          </SplideSlide>
          <SplideSlide>
            <img src = "IMG_2014.jpeg" className='sliderp2'></img>
            <p className='slidertext1'>これは外遊びをしている物無員。因みに、物理部無線班では何故か足にボールが当たると校庭一周です</p>
          </SplideSlide>
          </Splide>}
          <p className="next" onClick={scroll}>NEXT→</p>
          
          
          <motion.p 
           className='section2'
           key={posii}
           initial={{opacity:0.0}}
           animate={{opacity:1.0}}
           transition={{duration: 0.4, delay:2.2,function: easeOut}}
           >
            {position==0 ? abouttext.textsummer2:abouttext.none}
            {position==1 ? abouttext.text2nd:abouttext.none}
            {position==2 ? abouttext.textwinter:abouttext.none}
            {position==3 ? abouttext.text3rd:abouttext.none}
            {position==4 ? abouttext.textspring:abouttext.none}
            {position==5 ? abouttext.textjustbefore:abouttext.none}
            {position==6 ? abouttext.textgoal:abouttext.none}
          </motion.p>
            </div>
            </div>

)
}