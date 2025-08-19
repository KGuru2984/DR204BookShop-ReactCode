import React, { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import HomeMain from './HomeMain.jsx';
import RegisterUser from './RegisterUser.jsx';
import LoginUser from './LoginUser.jsx';

const LandingPage = () => {
  const [currentView, setCurrentView] = useState('home');
  const [typeUser,setTypeUser]=useState('Guest');
  const [roleT,setRoleT]=useState(0);
  const renderContent = () => {
    switch (currentView) {
      case 'register':
        return <RegisterUser />;
      case 'login':
        return <LoginUser setUserTypes={setTypeUser} setRoleType={setRoleT}/>;
      default:
        return <HomeMain />;
    }
  };

  return (
    <>
      <Navbar onNavigate={setCurrentView} userT={typeUser} roleT={roleT}/>
      <main>
        {renderContent()}
      </main>
      <Footer />
    </>
  );
};

export default LandingPage;
