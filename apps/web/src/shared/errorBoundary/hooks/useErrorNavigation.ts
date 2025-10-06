import { useCallback } from 'react';
import { useNavigate } from 'react-router';

export const useErrorNavigation = () => {
  const navigate = useNavigate();

  const handleGoBack = useCallback(() => {
    if (window.history?.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handleGoHome = useCallback(() => {
    navigate('/');
  }, [navigate]);

  return { handleGoBack, handleGoHome };
};