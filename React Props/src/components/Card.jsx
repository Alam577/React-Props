import React from 'react'



const Card = (props) => {
      

  return (
    <div className='card'>

      <div>

        <div className="top">
           <img src={props.logo} alt="myimg" />
           <button className='btn'> (^)</button>
        </div>

       <div className='center'>
          <h7>{props.user}</h7>
           <h4>{props.Role}</h4>

           <div className="tagName">
            <h5>{props.tag1} </h5>
            <h5>{props.tag2} </h5>
           </div>

           <h1>_____________</h1>

       </div>
      </div>

       <div className="bottom">

        <div className='BottomDiv'>
          

          <h5>${props.payment} / hr </h5>
          <h7>{props.location}</h7>

        </div>

         <button className='btn'>View More</button>

       </div>
    </div>
  )
}

export default Card;
