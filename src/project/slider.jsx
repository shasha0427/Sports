// // import Slider from "react-slick";
// // import "slick-carousel/slick/slick.css";
// // import "slick-carousel/slick/slick-theme.css";
// // import './slide.css';

// // const Imageslider =()=>{
// //     var settings = {
// //         dots: true,
// //         infinite: true,
// //         speed: 500,
// //         slidesToShow:1,
// //         slidesToScroll: 1,
// //         autoplay: true,
// //         autoplaySpeed: 2000,
// //       };
// //     return(
// //         <>
// //         <Slider {...settings}>
// //         <div><img src="cric.jpg" alt="" id="a"/>
// //          </div>
// //          <div><img src="cric.jpg" alt="" id="a"
// //          /></div>  
// //          <div><img src="cric.jpg" alt="" id="a"/></div>
// //          <div><img src="cric.jpg" alt="" id="a"/></div>
// //          <div><img src="cric.jpg" alt="" id="a"/></div>
// //          </Slider>
// //         </>
// //     )
// // }
// // export default Imageslider;





// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Slider from "react-slick";
// import './slider.css';
 


// const Slide =()=>{
//     var settings = {
//         dots: true,
//         infinite: true,
//         speed: 500,
//         slidesToShow:1,
//         slidesToScroll: 1,
//         autoplay: true,
//         autoplaySpeed: 3000,
//       };
//     return(
//       <>
//        <Slider {...settings}>
      
//         <div><img src="batminton2.png" alt="" id="a"
//         /></div>  
//         <div><img src="fifa1.png" alt="" id="a"/></div>
//         <div><img src="batminton.png" alt="" id="a"/></div>
//         <div><img src="test.png" alt="" id="a"/></div>
//         <div><img src="odi.png" alt="" id="a"/>
//         </div>
//         </Slider>
//         </>
//     )
// }

// export default Slide;





import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import './slider.css';

const Slide = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };

  return (
    <div className="slider-container">
      
      <div className="overlay-textfor">
        <h1 className="khelo">KHELO <span className="indi">INDIA</span></h1>
        <h6 className="ind">NATIONAL PROGRAM FOR DEVELOPMENT OF SPORTS</h6>
      </div>

     
      <div className="blurred-slider">
        <Slider {...settings}>
          <div><img src="batminton2.png" alt="slide1" /></div>
          <div><img src="fifa1.png" alt="slide2" /></div>
          <div><img src="batminton.png" alt="slide3" /></div>
          <div><img src="test.png" alt="slide4" /></div>
          <div><img src="odi.png" alt="slide5" /></div>
        </Slider>
      </div>
    </div>
  );
};

export default Slide;
