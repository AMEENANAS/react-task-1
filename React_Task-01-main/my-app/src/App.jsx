import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import List from './Components/List/List'
import { FaMobileAlt, FaCog, FaPalette, FaLaptopCode, FaFileAlt, FaGlobe } from 'react-icons/fa';
import HeroSection from './Components/HeroSection/HeroSection'
import FeaturesSection from './Components/FeatureCards/FeatureSection'

function App() {
  const [count, setCount] = useState(0)
  const featuresData = [
    {
      icon: <FaMobileAlt />,
      title: 'Showcase Your App',
      description: 'Showcase your app in style with this professional looking template.'
    },
    {
      icon: <FaCog />,
      title: 'Easy to Customize',
      description: 'Easily customize the text and replace the images to suit your own app.'
    },
    {
      icon: <FaPalette />,
      title: 'Unlimited Colors',
      description: 'Easily change the colors in CSS that can go well with your branding.'
    },
    {
      icon: <FaLaptopCode />,
      title: 'Responsive, HTML5, CSS3',
      description: 'Our template is 100% responsive and built with modern standards.'
    },
    {
      icon: <FaFileAlt />,
      title: 'Designed to Convert',
      description: 'Designed to engage your user and increase your conversion.'
    },
    {
      icon: <FaGlobe />,
      title: 'With no Boundaries',
      description: 'Use Bootstrap and PaperKit to add additional components.'
    }
  ];


  return (
    <>
      <List />
      <HeroSection />
      <FeaturesSection features={featuresData} />
    </>
  )
}

export default App
