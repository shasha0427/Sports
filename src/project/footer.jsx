import './footer.css';


const Footer = () => {
    return (
        <footer className="footer">
        <div className="footer__container">
            <p className="footer__text">© 2025 Sports Authority of India. All Rights Reserved</p>
            <ul className="footer__socials">
            <li><a href="facebook" className="footer__link">Facebook</a></li>
            <li><a href="Twitter" className="footer__link">Twitter</a></li>
            <li><a href="Instagram" className="footer__link">Instagram</a></li>
            </ul>
            
            <div className="footer__details">
                

            </div>
                <p className="footer__text">Visit our Khelo India website: <a href="https://kheloindia.gov.in" className="footer__link">kheloindia.gov.in</a></p>
                <p className="footer__text">Contact us: +91-1234567890 | Email: info@sportsauthorityofindia.in</p>
                
            </div>
       

        
        </footer>
        
    );
}
export default Footer;