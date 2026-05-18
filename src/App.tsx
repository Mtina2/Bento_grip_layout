/*import Schedule_content from './components/Schedule_content/schedule_content.tsx'
import Social_medial from './components/Social_media/social.tsx'
import Schedule_medial from './components/Schedule_medial/schedule_media.tsx'
import Using_Al from './components/Using_Al/ai.tsx'
import Multiple_platform from './components/Multiple_platforms/multipleP.tsx'
import Maintain_post from './components/Maintain_post/maintainP.tsx'
import Growth from './components/Growth/growth.tsx'
import Grow_followers from './components/Grow_followers/grow.tsx'
import './App.css'
export default function App() {
    
return(
     <div className ="bento_grid">
        <Schedule_content /> 
        <Social_medial/>
        <Schedule_medial/>
        <Using_Al/>
        <Multiple_platform/>
        <Maintain_post/>
        <Growth/>
        <Grow_followers/>
        
    </div>

    ) }*/


    
import Schedule_content from './components/Schedule_content/schedule_content.tsx'
import Social_medial from './components/Social_media/social.tsx'
import Schedule_medial from './components/Schedule_medial/schedule_media.tsx'
import Using_Al from './components/Using_Al/ai.tsx'
import Multiple_platform from './components/Multiple_platforms/multipleP.tsx'
import Maintain_post from './components/Maintain_post/maintainP.tsx'
import Growth from './components/Growth/growth.tsx'
import Grow_followers from './components/Grow_followers/grow.tsx'
import './App.css'

export default function App() {
  return (
    <div className="bento_grid">
      <div className="card-schedule-content"><Schedule_content /></div>
      <div className="card-social-media"><Social_medial/></div>
      <div className="card-schedule-media"><Schedule_medial/></div>
      <div className="card-using-ai"><Using_Al/></div>
      <div className="card-multiple-platform"><Multiple_platform/></div>
      <div className="card-maintain-post"><Maintain_post/></div>
      <div className="card-growth"><Growth/></div>
      <div className="card-grow-followers"><Grow_followers/></div>
    </div>
  );
}
