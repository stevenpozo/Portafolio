import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

// Keep the first browser render identical to SSR, then apply the user's preference.
export function useMotionPreference() {
  const preference = useReducedMotion();
  const [reduced, setReduced] = useState(false);
  useEffect(() => { setReduced(preference === true); }, [preference]);
  return reduced;
}
