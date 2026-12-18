import './DateWork.css'
import { abouttext } from '../assets/abouttext'
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
export default function Datework(){
  const {ref:ref3 ,inView:inView3} = useInView({
      triggerOnce:true,
      rootMargin:'0% 0px -50% 0px',
  });
  const {ref:ref4 ,inView:inView4} = useInView({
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
   {inView3 &&<h2 className='holidaytitl'>2.休みの期間</h2>}
   {inView3 && <>
   <p className='holiday'>{abouttext.holiday}</p>
   <p className='holiday1'>{abouttext.holiday1}</p>
   <div className='holidaywindow'>
   <img alt="仮画像" src = "IMG_2014.jpeg" className='imageD7'></img>
   <img alt="仮画像" src = "IMG_2014.jpeg" className='imageD8'></img>
   </div>
   </>}
   {inView3 &&
   <> 
   <h2 className='projecttitl' ref={ref4}>3.企画</h2>
   <p className='project'>{abouttext.project}</p>
   <div className='handler'>
   <img alt="仮画像" src = "IMG_2014.jpeg" className='imageD9'></img>
   <img alt="仮画像1" src = "IMG_2014.jpeg1" className='imageD10'></img>
   <img alt="仮画像2" src = "IMG_2014.jpeg2" className='imageD11'></img>
   <img alt="仮画像3" src = "IMG_2014.jpeg3" className='imageD12'></img>
   <img alt="仮画像" src = "IMG_2014.jpeg" className='imageD13'></img>
   <img alt="仮画像1" src = "IMG_2014.jpeg1" className='imageD14'></img>
   </div>
   </>            
   }
   {inView4 &&
   <>
   <h1 className='persontitl'>各人の活動</h1>
   <p className='person'>{abouttext.person}</p>
   <h2 className='personm1titl'>1.中一</h2>
   <p className='personm1'>{abouttext.personm1}</p>
   <img alt="仮画像" src = "IMG_2014.jpeg" className='imageD15'></img>
   <img alt="仮画像" src = "IMG_2014.jpeg" className='imageD16'></img>
   <h2 className='personm2'>2.中二</h2>
   <p>{abouttext.personm2}</p>
   <p>{abouttext.personm22}</p>
   </>}
   </div>
)
}