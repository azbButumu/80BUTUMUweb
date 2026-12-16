import './About.css'
import Aboutrole from  './aboutrole.jsx'
import Datework from './DateWork.jsx'
import '@splidejs/react-splide/css'
import { useInView } from 'react-intersection-observer';
import { abouttext } from '../assets/abouttext'
import { useState } from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { motion } from 'framer-motion'
export default function About() {
  const [first, firsttri] = useState(false);
var id= setTimeout(()=>{
  firsttri(true);
},2500);
  const [first2, firsttri2] = useState(false);
var id= setTimeout(()=>{
  firsttri2(true);
},1000);
  const {ref:ref ,inView:inView} = useInView({
      triggerOnce:true,
      rootMargin:'-80% 0px 0% 0px',
  });
  const {ref:ref2 ,inView:inView2} = useInView({
      triggerOnce:true,
      rootMargin:'0% 0px -40% 0px',
  });
  const {ref:ref3 ,inView:inView3} = useInView({
      triggerOnce:true,
      rootMargin:'0% 0px -65% 0px',
  });
  const {ref:ref4 ,inView:inView4} = useInView({
      triggerOnce:true,
      rootMargin:'0% 0px -90% 0px',
  });
  const {ref:refre ,inView:inViewre} = useInView({
      rootMargin:'-65% 0px 0% 0px',
  });
  return (
    <motion.div 
      className={first? 'about':'aboutfirst'}
      initial={!first&&{clipPath: 'inset(-10% 100% 0 0)'}}
      animate={!first&&{clipPath: 'inset(-10% 0% 0 0)'}}
      transition={!first&&{duration: 0.5}}
      style={!first&&{top: '-10vh'}}
      >
       <div className={inViewre ? (first? 'image':'firstimage'):'fadeImage'}>
            <img alt="画像" src = "image1.jpeg" className='imageA'></img>
            <img alt="仮画像" src = "IMG_2014.jpeg" className='imageB'></img>
            <img alt="画像" src = "image1.jpeg" className='imageC'></img>
            <img alt="仮画像" src = "IMG_2014.jpeg" className='imageD'></img>
               <div className={inViewre ? '':'whitefilter'} ></div>
                  </div>
                  {!first && <h1 className='backfirst'>HOME</h1>}
                  {!first && <h1 className='backfirst1'>ROOM1</h1>}
                  {!first && <h1 className='backfirst2'>ROOM2</h1>}
                  {!first && <h1 className='backfirst3'>ABOUT</h1>}
                  {!first && <h1 className='backfirst4'>PRODUCT</h1>}
          <h1 ref={refre} className={first? 'h1titl':'hititlhidden'}>物理部無線班</h1>

           <div className='period1' >         
           <h2 className={inView ? 'h2move':'h2wait' }>物理部無線班とは</h2>{inView&&<div className={inView ? 'backh2move':'backh2' }></div>}
           <div ref={ref} className={inView ? 'text1appeare':'text1' }>
           {inView && (<>
           <p ref={ref2}>{ abouttext.text1 }</p>
           </>)}
           </div>
           <div className={inView2 ? 'text2appeare':'' }>
           {inView2 && (<>
           <img  src = "IMG_2014.jpeg" className='printimage' ></img>
           <img  src = "image1.jpeg" className='printimage1' ></img>
           <img    src = "image1.jpeg" className='printimage2' ></img>
           <p className='text2' ref={ref3}>{inView2 && abouttext.text2 }</p>
           <Splide
              className='slider'
              aria-label="スライダー１"
              options={{
                autoplay: true,
                intervsl: 200,
                petPage: 2,
                type: 'loop',
                arrows: false,
              }}
           >
          <SplideSlide>
            <img src = "IMG_2014.jpeg" className='slider1'></img>
            <p className='slidertext'>いちご</p>
          </SplideSlide>
          <SplideSlide>
            <img src = "IMG_2014.jpeg" className='slider1'></img>
            <p className='slidertext'>いよかん</p>
          </SplideSlide>
          </Splide>
          </>)}
          </div>
          </div>


          <div className='period2'>
          <h1 className={inView3 ? 'titl2h1':'titl2h1hidden'}> 一年の活動風景</h1>
          {inView3 && <p className={inView3 ? 'text7':'text7hidden'}>{abouttext.text7}</p>}
          {inView3 && <Aboutrole className="linechart"/>}
          <div ref={ref4}  style={{position:"absolute", top:"140vh", height:"40vh", width:"30vw"}}></div>
          </div>
          <div className='period3'>
          <h1 className={inView4 ? 'titl3h1':'titl3h1hidden'}> 日々の活動</h1>
          {inView4 && <Datework className="datechart"/>}
          </div>
          </motion.div>


  )
}
