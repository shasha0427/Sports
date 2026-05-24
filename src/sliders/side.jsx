import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
 


const Slide =()=>{
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow:3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        gap: 20,
      };
    return(
      <>
       <Slider {...settings}>
       <div><img src="cric.jpg" alt="" id="a"/>
       <h1>shasha</h1></div>
        <div><img src="cric.jpg" alt="" id="a"
        /></div>  
        <div><img src="cric.jpg" alt="" id="a"/></div>
        <div><img src="cric.jpg" alt="" id="a"/></div>
        <div><img src="cric.jpg" alt="" id="a"/></div>
        </Slider>
        </>
    )
}

export default Slide;