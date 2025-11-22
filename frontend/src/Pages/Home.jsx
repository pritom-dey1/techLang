import AboutUs from "../Components/Home/About";
import Banner from "../Components/Home/Banner";
import CustomerReviews from "../Components/Home/CustomerReviews";
import FaqWithForm from "../Components/Home/FaqWithForm";
import TopCourses from "../Components/Home/TopCourses";
const Home = () => {
  return (
    <>
      <Banner></Banner>
      <AboutUs></AboutUs>
      <TopCourses></TopCourses>
      <CustomerReviews></CustomerReviews>
      <FaqWithForm></FaqWithForm>
    </>
  );
};

export default Home;
