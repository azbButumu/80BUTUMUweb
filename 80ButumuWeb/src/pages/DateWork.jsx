import './DateWork.css'
import { abouttext } from '../assets/abouttext'
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
export default function Datework(){
  const {ref:ref3 ,inView:inView3} = useInView({
      triggerOnce:true,
      rootMargin:'0% 0px -50% 0px',
  });
   return(
   <div>
   <p className='titl3'>ここからは日々の、文化祭に向けての制作風景を紹介します。</p>
   <h2 className='normaldatetitl'>1.平日</h2>
   <p className="normaldate">{abouttext.normaldate}</p>
   <img alt="仮画像" src = "IMG_2014.jpeg" className='imageD1'></img>
   <p className='normaldate1'>{abouttext.normaldate1}</p>
   <div className='scl'>
   <img alt="仮画像" src = "IMG_2014.jpeg" className='imageD2'></img>
   <img alt="仮画像" src = "IMG_2014.jpeg" className='imageD3'></img>
   <img alt="仮画像" src = "IMG_2014.jpeg" className='imageD4'></img>
   </div>
   <p className='normaldate2'>{abouttext.normaldate2}</p>
   <div className="sclhalf">
   <img alt="仮画像" src = "IMG_2014.jpeg" className='imageD5' ref={ref3}></img>
   <img alt="仮画像" src = "IMG_2014.jpeg" className='imageD6'></img>
   </div>
   <p className='normaldatelast'>これは「筐体」という切り札でパー研との差別化を図るゲーム制作者</p>
   {inView3 && <h2 className='pergraidetitl'>2.各学年のようす</h2>}
   </div>
)
}