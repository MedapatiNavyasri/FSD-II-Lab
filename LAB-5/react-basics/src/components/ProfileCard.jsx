import Header from './Header';
import Footer from './Footer';
function ProfileCard({ name, branch, year }) {
 return (
 <div style={{ border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden', maxWidth: '400px' }}>
 <Header />
 <div style={{ padding: '16px' }}>
 <h3>{name}</h3>
 <p>Branch: {branch}</p>
 <p>Year: {year}</p>
 </div>
 <Footer />
 </div>
 );
}
export default ProfileCard;