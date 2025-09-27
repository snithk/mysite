import './App.css';
import { Member } from './member';
import { useState } from 'react';
import Confetti from 'react-confetti';

function App() {
  const members = [
    { name: 'Snithik', city: 'Nizamabad' },
    { name: 'Santosh', city: 'Hyderabad' },
    { name: 'Ravi', city: 'Chennai' },
    { name: 'Anjali', city: 'Bangalore' },
    { name: 'Kiran', city: 'Pune' },
    { name: 'Manoj', city: 'Delhi' },
    { name: 'Divya', city: 'Mumbai' },
    { name: 'Sneha', city: 'Kolkata' },
    { name: 'Rahul', city: 'Lucknow' },
    { name: 'Arjun', city: 'Jaipur' },
    { name: 'Pooja', city: 'Goa' },
    { name: 'Vikram', city: 'Surat' },
    { name: 'Harsha', city: 'Vizag' },
    { name: 'Meena', city: 'Nagpur' },
    { name: 'Ramesh', city: 'Patna' },
    { name: 'Swathi', city: 'Coimbatore' },
    { name: 'Vivek', city: 'Noida' },
    { name: 'Geetha', city: 'Trivandrum' },
    { name: 'Pranav', city: 'Mysore' },
    { name: 'Shreya', city: 'Ahmedabad' }
  ];
  const [showConfetti, setShowConfetti] = useState(false);
  const [randomMember, setRandomMember] = useState(null);

  function handleClick() {
    const randomIndex = Math.floor(Math.random() * members.length);
    setRandomMember(members[randomIndex]);
  }

  return (
    <div className='App'>
      <div className='h1'>
        <h1 className='H'>Welcome to React</h1>
      </div>

      <div className="About">
        <h1>Members</h1>
        <p>List of the students in the class, selected randomly from cities in India.</p>
      </div>

      <div className="members-row"> 
        {members.map((value, index) => (
          <Member key={index} Name={value.name} City={value.city}/>
        ))}
      </div>
         {randomMember && (
        <div className="random-member">
           <Confetti numberOfPieces={150} recycle={false} />
          
          <div className='random'>{randomMember.name} </div>
        </div>
      )}
      <div className='btn1'>
        <button className='btn' onClick={handleClick}>Click Me</button>
      </div>

     
    </div>
  );
}

export default App;
