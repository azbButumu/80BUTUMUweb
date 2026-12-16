import './DateWork.css'
import { abouttext } from '../assets/abouttext'
export default function Datework(){
   return(
   <div>
   <p className='titl3'>ここからは日々の、文化祭に向けての制作風景を紹介します。</p>
   <h2 className='normaldatetitl'>1.平日</h2>
   <p className="normaldate">{abouttext.normaldate}</p>
   <img alt="仮画像" src = "IMG_2014.jpeg" className='imageD1'></img>
   </div>
)
}