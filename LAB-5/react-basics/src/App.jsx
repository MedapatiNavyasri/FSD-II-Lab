import ProfileCard from './components/ProfileCard';
function App() {
 return (
 <div style={{ display: 'flex', gap: '20px', padding: '20px', flexWrap: 'wrap' }}>
 <ProfileCard name="Anitha" branch="CSE" year={3} />
 <ProfileCard name="Ravi" branch="ECE" year={2} />
 </div>
 );
}
export default App;