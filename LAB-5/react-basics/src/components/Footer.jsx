import { Component } from 'react';
class Footer extends Component {
 render() {
 return (
 <footer style={{ background: '#1E293B', color: 'white', padding: '10px', textAlign: 'center' }}>
 <p>&copy; {new Date().getFullYear()} Full Stack Development Lab</p>
 </footer>
 );
 }
}
export default Footer;