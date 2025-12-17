import React from 'react'
import Card from './components/Card.jsx'

const App = () => {
  return (
    <div className="parent">
      {/* {Card(Sidd)} */}
      <Card user="Amazon" Role="Software Developer" logo="https://1000logos.net/wp-content/uploads/2016/10/Amazon-Logo-2000.png" tag1="Part Time" tag2="Senior Level" payment={120} location="Mumbai"/>
      <Card user="Apple" Role="UI/UX" logo="https://1000logos.net/wp-content/uploads/2019/06/Apple-Logo.jpg" tag1="Full Time" tag2="Junior Level" payment={140} location="Banglore"/>
      <Card user="Netflix" Role="Graphic Designer" logo="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZQ3Y__2KYyUprIF0kQPEBzcSSfJHz9Ko99g&s" tag1="Full Time" tag2="Senior Level" payment={220} location="Gurugram"/>
      <Card user="Spotify" Role="Tester" logo="https://1000logos.net/wp-content/uploads/2017/11/Spotify-Logo-tumb.png" tag1="Part Time" tag2="junior Level" payment={100} location="Hydrabad"/>
      <Card user="Spotify" Role= "Software Dwveloper" logo="https://1000logos.net/wp-content/uploads/2017/11/Spotify-Logo-tumb.png" tag1="full Time" tag2="senior Level" payment={300} location="Chenni"/>
      <Card user="Netflix" Role="UI/UX" logo="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZQ3Y__2KYyUprIF0kQPEBzcSSfJHz9Ko99g&s" tag1="full Time" tag2="Senior Level" payment={160} location="Delhi"/>



      

      
    </div>
  )
}

export default App



// .card .top{
//   display: flex;
//   align-items: flex-start;
//   justify-content: space-between;
//   margin-bottom: 30px;
// }

// .top button{
//   display: flex;
//   align-items: center;
//   border: 1px solid #dadada;
//   padding: 3px 6px;
//   font-size: 10px;
//   border-radius: 5px;
//   gap: 3px;
//   background-color: transparent;
//   color: #8b8b8b;
// }

// .center h3{
//   font-size: 16px;
//   font-weight: 500;
// }
// .center h3 span{
//   font-size: 9px;
//   font-weight: 400;
//   color: #aeaeae;
// }

// .center h2{
//   font-size: 21px;
//   font-weight: 500;

// }
// .center .tag{
//   display: flex;
//   margin-top: 10px;
//   gap: 5px;
// }
// .center .tag h4{
//   font-size: 10px;
//   background-color: #e4e4e4;
//   color: #202020;
//   font-weight: 500;
//   padding: 4px 8px;
//   border-radius: 3px;
// }
// .bottom{
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   border-top: 1.5px solid #d7d7d7ce;
//   padding-top: 15px;
// }

// .bottom button{
//   background-color: rgb(18, 18, 18);
//   color: white;
//   padding: 7px 16px;
//   border: none;
//   border-radius: 5px;
//   font-size: 12px;
//   column-width: 600;
// }

