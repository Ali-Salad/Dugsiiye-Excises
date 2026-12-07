import React, { useState } from 'react'
import LanguageContext from './LanguageContext'
import Greeting from './Greeting'

const App = () => {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage((prevLang) => (prevLang === 'en' ? 'es' : 'en'))
  }

  return (
    <LanguageContext.Provider value={language}>
      <button
        onClick={toggleLanguage}
        style={{ width: 'fit-content', alignSelf: 'center', padding: '8px 16px' }}
      >
        Switch to {language === 'en' ? 'Spanish' : 'English'}
      </button>
      <Greeting />
    </LanguageContext.Provider>
  )
}

export default App