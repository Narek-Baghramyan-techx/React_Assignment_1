import ProfileCard from './ProfileCard'

import worker1 from '../WorkersImg/worker-1.jpeg';
import worker2 from '../WorkersImg/worker-2.jpeg';
import worker3 from '../WorkersImg/worker-3.jpeg';

const container = {
    background: '#f8f8f8',
    fontSize: '1.5rem',
    margin: '20px auto',      
    padding: '20px',
    width: 'fit-content',   
    textAlign: 'center',
    borderRadius: '12px'
}

const cards = {
    display: 'flex' ,
    gap: '20px'
}

const team = [
  { name: 'Sara', title: 'HR', img: worker1 },
  { name: 'John', title: 'Product Manager', img: worker2 },
  { name: 'Sara', title: 'General Laborer', img: worker3 },
];

function ProfileCards (){
    return (
        <div style={container}>
            <h3>Our Team</h3>
            <img src="" alt="" />

            <div style={cards}>
                {team.map((person, i) => (
                    <ProfileCard key={i} {...person} imageUrl={person.img} />
                ))}
            </div>
        </div>
    );
}

export default ProfileCards