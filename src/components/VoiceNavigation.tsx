import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX, Navigation, ArrowRight, ArrowLeft, ArrowUp } from 'lucide-react';

interface VoiceNavigationProps {
  isActive: boolean;
  currentStep: NavigationStep;
}

interface NavigationStep {
  instruction: string;
  distance: number; // in meters
  direction: 'straight' | 'left' | 'right' | 'uturn';
  streetName?: string;
}

export function VoiceNavigation({ isActive, currentStep }: VoiceNavigationProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

  // Speak instruction
  const speak = (text: string) => {
    if (!synthRef.current || isMuted) return;

    // Cancel any ongoing speech
    synthRef.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);

    synthRef.current.speak(utterance);
  };

  // Generate instruction text
  const getInstructionText = (step: NavigationStep): string => {
    const distanceText = step.distance < 100 
      ? `in ${step.distance} meters` 
      : `in ${Math.round(step.distance / 100) * 100} meters`;

    let directionText = '';
    switch (step.direction) {
      case 'left':
        directionText = 'Turn left';
        break;
      case 'right':
        directionText = 'Turn right';
        break;
      case 'uturn':
        directionText = 'Make a U-turn';
        break;
      default:
        directionText = 'Continue straight';
    }

    const streetText = step.streetName ? ` onto ${step.streetName}` : '';
    return `${directionText}${streetText} ${distanceText}`;
  };

  // Auto-speak when instruction changes
  useEffect(() => {
    if (isActive && currentStep) {
      const text = getInstructionText(currentStep);
      speak(text);
    }
  }, [currentStep, isActive]);

  // Get direction icon
  const getDirectionIcon = () => {
    switch (currentStep.direction) {
      case 'left':
        return ArrowLeft;
      case 'right':
        return ArrowRight;
      case 'uturn':
        return Navigation;
      default:
        return ArrowUp;
    }
  };

  const DirectionIcon = getDirectionIcon();

  if (!isActive) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-24 left-4 right-4 z-40"
    >
      <motion.div
        animate={{
          scale: isPlaying ? [1, 1.02, 1] : 1,
        }}
        transition={{
          duration: 0.5,
          repeat: isPlaying ? Infinity : 0,
        }}
        className="bg-white rounded-2xl shadow-2xl p-4"
      >
        <div className="flex items-center gap-4">
          {/* Direction Icon */}
          <motion.div
            animate={{
              rotate: currentStep.direction === 'uturn' ? [0, 180] : 0,
            }}
            className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center flex-shrink-0"
          >
            <DirectionIcon className="w-8 h-8 text-white" />
          </motion.div>

          {/* Instruction */}
          <div className="flex-1">
            <p className="text-gray-900 mb-1">{currentStep.instruction}</p>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Navigation className="w-4 h-4" />
              <span>
                {currentStep.distance < 1000 
                  ? `${currentStep.distance}m` 
                  : `${(currentStep.distance / 1000).toFixed(1)}km`}
              </span>
            </div>
          </div>

          {/* Mute Toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMuted(!isMuted)}
            className={`p-3 rounded-xl ${
              isMuted ? 'bg-gray-200 text-gray-600' : 'bg-blue-100 text-blue-600'
            }`}
          >
            {isMuted ? (
              <VolumeX className="w-6 h-6" />
            ) : (
              <Volume2 className="w-6 h-6" />
            )}
          </motion.button>
        </div>

        {/* Distance Progress Bar */}
        <div className="mt-3 w-full bg-gray-200 rounded-full h-1">
          <motion.div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-1 rounded-full"
            initial={{ width: '0%' }}
            animate={{ 
              width: `${Math.max(0, 100 - (currentStep.distance / 500 * 100))}%` 
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

// Demo navigation steps for testing
export const DEMO_NAVIGATION_STEPS: NavigationStep[] = [
  {
    instruction: 'Head north on Main Street',
    distance: 500,
    direction: 'straight',
    streetName: 'Main Street'
  },
  {
    instruction: 'Turn right onto Park Avenue',
    distance: 200,
    direction: 'right',
    streetName: 'Park Avenue'
  },
  {
    instruction: 'Turn left onto Oak Road',
    distance: 150,
    direction: 'left',
    streetName: 'Oak Road'
  },
  {
    instruction: 'Continue straight',
    distance: 300,
    direction: 'straight'
  },
  {
    instruction: 'Destination will be on your right',
    distance: 50,
    direction: 'right'
  }
];