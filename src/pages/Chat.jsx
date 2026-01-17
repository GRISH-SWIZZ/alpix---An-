import { useEffect, useState } from 'react';
import { AnimatedAIChat } from '../components/ui/animated-ai-chat';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';

export default function Chat() {
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user?.displayName) {
        setUserName(user.displayName);
      }
    });

    return () => unsubscribe();
  }, []);

  return <AnimatedAIChat userName={userName} />;
}
