import './aboutrole.css'
import { abouttext } from '../assets/abouttext'
export default function Aboutrole(){
    return( <>
    <div className="linechart">
        <div className='line'>
            </div>
            <div className="pointsummer"></div>
            <div className="pointsummer1"></div>
            <div className="point2"></div>
            <div className="pointwinter"></div>
            <div className="point3"></div>
            <div className="pointspring"></div>
            <div className="pointjustbefore"></div>
            <div className="pointgoal"></div>

            <p className='summer'>{abouttext.textsummer}</p>
            </div>

            <div className='line1'></div><div className='line2'></div>
            </>
)
}