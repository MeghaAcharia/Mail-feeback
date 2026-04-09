import React from 'react';
import featureimage from '../images/Frame 19.png'

function Features() {
  return (
    <div id='features'>
        <div className='features-model'>
            <img src={featureimage} alt='feature-image'/>
        </div>
        <div className='features-text'>
            <h2>Features</h2>
            <h4>Create in minutes</h4>
            <p>No need to search the reciepant email,you can directly send by clicking a button.</p>
            <h4> Send via email</h4>
            <p>You can send any problems facing directly to the mail</p>
            <h4>what is it?</h4>
            <p> Email feedback is a process of collecting feedback through email. Check file data and send review through mail.</p>
            <button>view more about us</button>
        </div>
    </div>
  )
}

export default Features;