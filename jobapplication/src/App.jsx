import Home from './Pages/Home';
import About from './Pages/About';
import Products from './Pages/Products';
import Jobs, {jobsLoader} from './Pages/Jobs';
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider} from 'react-router-dom';
import Services from './Pages/Services';
import RootLayout from './Layouts/RootLayout';
import ContactLayout from './Layouts/ContactLayout';
import ContactInfo from './Components/ContactInfo';
import ContactForm from './Components/ContactForm';
import NotFound from './Components/NotFound';
import JobsLayout from './Layouts/JobsLayout';
import JobDetails, { JobDetailsLoader } from './Components/JobDetails';
import Error from './Components/Error';


const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About/>} />
        <Route path="products" element={<Products />} />
        <Route path='services' element={<Services />} />
        <Route path="contact" element={<ContactLayout />}> 
          <Route path='info' element={<ContactInfo />}/>
          <Route path='form' element={<ContactForm />}/>
        </Route>
        <Route path="jobs" element={<JobsLayout />} >
          <Route index element={<Jobs />} loader={jobsLoader}/>
          <Route path=':id' element={<JobDetails />} loader={JobDetailsLoader} errorElement={<Error/>}/>
        </Route>
        <Route path='*' element={<NotFound />}/>
      </Route>
    )
  )
  return (
    <RouterProvider router={router}/>
  )
};

export default App

