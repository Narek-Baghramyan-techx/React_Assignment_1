const card = {
  background: '#ffffff',
  borderRadius: '20px',
  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
  padding: '30px 20px',
  width: '260px',
  textAlign: 'center'
};

const imageStyle = {
  width: '120px',
  height: '120px',
  borderRadius: '50%',
  objectFit: 'cover',
  marginBottom: '16px'
};

const nameStyle = {
  fontSize: '1.4rem',
  fontWeight: '600',
  margin: '0'
};

const titleStyle = {
  fontSize: '1rem',
  color: '#888',
  marginTop: '6px'
};

function ProfileCard({ name, title, imageUrl }) {
  return (
    <div style={card}>
      <img src={imageUrl} alt={name} style={imageStyle} />
      <h4 style={nameStyle}>{name}</h4>
      <p style={titleStyle}>{title}</p>
    </div>
  );
}

export default ProfileCard;