import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Testimonials from './components/Testimonials'
import FeaturesGrid from './components/FeaturesGrid'
import ComparisonTable from './components/ComparisonTable'
import PlanFinder from './components/PlanFinder'
import Footer from './components/Footer'
import Onboarding from './components/Onboarding'
import { useState } from 'react'

import PersonalizedHome from './components/PersonalizedHome'
import { translations } from './translations'
import LoginPage from './components/LoginPage'
import SignupPage from './components/SignupPage'
import AllPlansPage from './components/AllPlansPage'
import UserDashboard from './components/UserDashboard'
import CallbackPage from './components/CallbackPage'
import PayDirectPage from './components/PayDirectPage'
import Notification from './components/Notification'


function App() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [isPersonalized, setIsPersonalized] = useState(false);
  const [userData, setUserData] = useState(null);
  const [lang, setLang] = useState('EN'); // 'EN' or 'HI'
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showAllPlans, setShowAllPlans] = useState(false);
  const [showCallback, setShowCallback] = useState(false);
  const [showPayDirect, setShowPayDirect] = useState(false);
  const [initialFilters, setInitialFilters] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [notification, setNotification] = useState(null);

  const notify = (message, type = 'info') => {
    setNotification({ message, type });
  };


  const t = translations[lang] || translations.EN;

  const startOnboarding = () => setShowOnboarding(true);
  const finishOnboarding = (data) => {
    setUserData(data);
    setIsPersonalized(true);
    setShowOnboarding(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetPersonalization = () => {
    setIsPersonalized(false);
    setUserData(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (user) => {
    setUserData(user);
    setIsLoggedIn(true);
    setIsPersonalized(true);
    setShowLogin(false);
    setShowSignup(false);
    setShowAllPlans(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsPersonalized(false);
    setUserData(null);
    setShowAllPlans(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShowAllPlans = (filters = null) => {
    setInitialFilters(filters);
    setShowAllPlans(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToPlanFinder = () => {
    const el = document.getElementById('plan-finder');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Header 
        currentLang={lang} 
        onLangChange={setLang} 
        onLoginClick={() => setShowLogin(true)}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        userData={userData}
        onBackToHome={() => setShowAllPlans(false)}
        isViewingAllPlans={showAllPlans}
        notify={notify}
      />

      <main>
        {showPayDirect ? (
          <PayDirectPage onBack={() => setShowPayDirect(false)} notify={notify} />
        ) : showCallback ? (
          <CallbackPage onBack={() => setShowCallback(false)} notify={notify} />
        ) : isLoggedIn ? (

          <UserDashboard 
            user={userData} 
            onFindPlans={() => handleShowAllPlans()} 
            onRequestCallback={() => setShowCallback(true)}
            notify={notify}
            translations={t}
          />


        ) : showAllPlans ? (
          <AllPlansPage 
            isLoggedIn={isLoggedIn} 
            onLoginClick={() => setShowLogin(true)} 
            initialFilters={initialFilters}
            onRequestCallback={() => setShowCallback(true)}
            notify={notify}
            translations={t}
            lang={lang}
          />
        ) : isPersonalized ? (
          <PersonalizedHome 
            userData={userData} 
            onReset={resetPersonalization} 
            translations={t} 
            isLoggedIn={isLoggedIn}
            onLoginClick={() => setShowLogin(true)}
            notify={notify}
          />

        ) : (
          <>
            <Hero onStart={() => handleShowAllPlans()} onPayDirect={() => setShowPayDirect(true)} translations={t.hero} notify={notify} />
            <Testimonials translations={t.testimonials} />
            <FeaturesGrid onStart={scrollToPlanFinder} translations={t.features} notify={notify} />
            <ComparisonTable translations={t.comparison} notify={notify} />

            <section className="final-cta-section">
                <div className="container">
                    <div className="final-cta-banner">
                        <div className="cta-banner-content">
                            <h2>{t.finalCTA.title}</h2>
                            <p>{t.finalCTA.desc}</p>
                            <button onClick={() => handleShowAllPlans()} className="btn btn--hero">{t.finalCTA.btn}</button>
                        </div>
                        <div className="cta-banner-image">
                            <img src="/many rm.png" alt="Happy Protected Community" />
                        </div>
                    </div>
                </div>
            </section>
            <PlanFinder 
              translations={t.planFinder} 
              onLoginClick={() => setShowLogin(true)} 
              isLoggedIn={isLoggedIn} 
              onRecommendationClick={(goal) => handleShowAllPlans({ goal })}
              notify={notify}
            />
          </>
        )}
      </main>
      
      <Footer translations={t.footer} notify={notify} />

      {showOnboarding && <Onboarding onFinish={finishOnboarding} onClose={() => setShowOnboarding(false)} notify={notify} translations={t} />}
      {showLogin && (
        <LoginPage 
            onLogin={handleLoginSuccess} 
            onCancel={() => setShowLogin(false)} 
            translations={t} 
            onSwitchToSignup={() => {
                setShowLogin(false);
                setShowSignup(true);
            }}
            notify={notify}
        />
      )}
      {showSignup && (
        <SignupPage 
            onSignup={handleLoginSuccess} 
            onCancel={() => setShowSignup(false)} 
            onSwitchToLogin={() => {
                setShowSignup(false);
                setShowLogin(true);
            }}
            notify={notify}
        />
      )}

      {notification && (
        <Notification 
          message={notification.message} 
          type={notification.type} 
          onClose={() => setNotification(null)} 
        />
      )}

    </div>
  )
}

export default App
