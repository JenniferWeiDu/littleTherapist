import React, { useState } from 'react';
import { AppScreen, UserProgress } from './types';
import CharacterCreator from './components/CharacterCreator';
import LevelMap from './components/LevelMap';
import LessonView from './components/LessonView';
import ClientSession from './components/ClientSession';
import SessionResult from './components/SessionResult';
import CertificationTest from './components/CertificationTest';
import CertificateView from './components/CertificateView';
import Graduation from './components/Graduation';
import WallOfWisdom from './components/WallOfWisdom';

// Default Scenarios
const PANDA_SCENARIO = {
  id: 'panda1',
  clientName: 'Leo',
  clientAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbTrWyIoJOvEmpAIWfFZ-jayYRJFmLuDXnsutWswN6MEtFHTpyT1SLiarwC-2lgPXopdZRQh6zHy9NIQM0XvqgT97YklMq04690EU3WUpr66wI21RlStknXkXkqaFnUPY9EjO9ke3sUpr3Api4stEbcsdI967012AlATVyPq_UtD1IH-6e9cQKNJ5ZMwCp-WfEV_e4QKc-BzUaxaYW-KhpKt0bjhoJb2TlKsLu7AKkMT67RkjZeYq5IeV6zNzh040cF0sbGjOX_J3n',
  dialogue: "I'm feeling really lonely at school.",
  happiness: 40,
  correctConcept: 'Empathy',
  options: [
    { text: "That sounds hard.", isCorrect: true, feedback: "You validated his feelings perfectly!" },
    { text: "Why don't you make friends?", isCorrect: false, feedback: "This might sound judgmental to a sad client." },
    { text: "I understand how that feels.", isCorrect: true, feedback: "Great use of empathy!" },
    { text: "Don't be sad.", isCorrect: false, feedback: "Invalidating feelings can make clients feel worse." }
  ]
};

const VASE_SCENARIO = {
  id: 'panda2',
  clientName: 'Leo',
  clientAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbTrWyIoJOvEmpAIWfFZ-jayYRJFmLuDXnsutWswN6MEtFHTpyT1SLiarwC-2lgPXopdZRQh6zHy9NIQM0XvqgT97YklMq04690EU3WUpr66wI21RlStknXkXkqaFnUPY9EjO9ke3sUpr3Api4stEbcsdI967012AlATVyPq_UtD1IH-6e9cQKNJ5ZMwCp-WfEV_e4QKc-BzUaxaYW-KhpKt0bjhoJb2TlKsLu7AKkMT67RkjZeYq5IeV6zNzh040cF0sbGjOX_J3n',
  dialogue: "I broke my mom's favorite vase today. I feel like I'm just a bad person who always messes up...",
  happiness: 45,
  correctConcept: 'Unconditional Positive Regard',
  options: [
    { text: "You're not a bad person just because you made a mistake.", isCorrect: true, feedback: "Exactly! Separate the behavior from the person." },
    { text: "You should have been more careful.", isCorrect: false, feedback: "This sounds critical rather than supportive." },
    { text: "Why do you think you're so clumsy?", isCorrect: false, feedback: "Avoid labeling the client." },
    { text: "Vases can be replaced, don't worry.", isCorrect: false, feedback: "This minimizes their feelings of guilt." }
  ]
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.CHARACTER_CREATOR);
  const [userProgress, setUserProgress] = useState<UserProgress>({
    name: 'Dr. Alex',
    xp: 450,
    coins: 100,
    level: 1,
    skinTone: '#eac08d',
    outfit: 'lab-coat',
    faceShape: 'oval'
  });
  const [currentScenario, setCurrentScenario] = useState(PANDA_SCENARIO);

  const navigate = (screen: AppScreen) => {
    window.scrollTo(0,0);
    setCurrentScreen(screen);
  };

  const handleUpdateUser = (updates: Partial<UserProgress>) => {
    setUserProgress(prev => ({ ...prev, ...updates }));
  };

  const startSession = (scenarioId: string) => {
    if (scenarioId === 'vase') {
      setCurrentScenario(VASE_SCENARIO);
    } else {
      setCurrentScenario(PANDA_SCENARIO);
    }
    navigate(AppScreen.PRACTICE_SESSION);
  };

  return (
    <div className="flex justify-center min-h-screen bg-gray-100 dark:bg-black">
      <div className="w-full max-w-[480px] bg-background-light dark:bg-background-dark min-h-screen shadow-2xl relative overflow-hidden flex flex-col">
        
        {currentScreen === AppScreen.CHARACTER_CREATOR && (
          <CharacterCreator 
            onConfirm={(name, skin, outfit, face) => {
              handleUpdateUser({ name, skinTone: skin, outfit, faceShape: face });
              navigate(AppScreen.MAP);
            }} 
            initialName={userProgress.name}
          />
        )}

        {currentScreen === AppScreen.MAP && (
          <LevelMap 
            userProgress={userProgress}
            onStartStage={() => navigate(AppScreen.LESSON_1)}
            onNavigate={(tab) => {
                if(tab === 'Profile') navigate(AppScreen.WALL_OF_WISDOM);
            }}
          />
        )}

        {currentScreen === AppScreen.LESSON_1 && (
          <LessonView 
            onBack={() => navigate(AppScreen.MAP)}
            onNext={() => startSession('panda')}
          />
        )}

        {currentScreen === AppScreen.PRACTICE_SESSION && (
          <ClientSession 
            scenario={currentScenario}
            onBack={() => navigate(AppScreen.MAP)}
            onComplete={() => navigate(AppScreen.SESSION_RESULT)}
          />
        )}

        {currentScreen === AppScreen.SESSION_RESULT && (
          <SessionResult 
            xpEarned={50}
            coinsEarned={50}
            currentXp={userProgress.xp}
            onNext={() => {
                // If we just finished panda, maybe go to vase, or test.
                // For demo flow, let's assume session flow leads to test.
                if (currentScenario.id === 'panda1') {
                    startSession('vase');
                } else {
                    navigate(AppScreen.CERTIFICATION_TEST);
                }
            }}
          />
        )}

        {currentScreen === AppScreen.CERTIFICATION_TEST && (
          <CertificationTest 
            onBack={() => navigate(AppScreen.MAP)}
            onComplete={() => navigate(AppScreen.CERTIFICATE)}
          />
        )}

        {currentScreen === AppScreen.CERTIFICATE && (
          <CertificateView 
            onNext={() => navigate(AppScreen.GRADUATION)}
          />
        )}

        {currentScreen === AppScreen.GRADUATION && (
          <Graduation 
            onNext={() => navigate(AppScreen.WALL_OF_WISDOM)}
          />
        )}

        {currentScreen === AppScreen.WALL_OF_WISDOM && (
          <WallOfWisdom 
            onBack={() => navigate(AppScreen.MAP)}
            userProgress={userProgress}
          />
        )}

      </div>
    </div>
  );
}
