import "./Footer.css"
const Footer = ({nama}) => {
    return(
        <div className="footer">
        <footer>
            <h3>Copyright &copy;2026 Developed by {nama}</h3>
            <span>Make with &#10083;</span>
        </footer>
        </div>
    )
};

export default Footer