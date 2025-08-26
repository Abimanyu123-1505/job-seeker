import { useState, useCallback } from 'react';
import { SwipeGesture, SwipeDirection } from '@/types';

interface UseSwipeGestureProps {
  onSwipe: (direction: SwipeDirection) => void;
  threshold?: number;
}

export const useSwipeGesture = ({ onSwipe, threshold = 100 }: UseSwipeGestureProps) => {
  const [gesture, setGesture] = useState<SwipeGesture>({
    startX: 0,
    startY: 0,
    currentX: 0,
    currentY: 0,
    isDragging: false,
  });

  const handleStart = useCallback((clientX: number, clientY: number) => {
    setGesture({
      startX: clientX,
      startY: clientY,
      currentX: clientX,
      currentY: clientY,
      isDragging: true,
    });
  }, []);

  const handleMove = useCallback((clientX: number, clientY: number) => {
    setGesture(prev => ({
      ...prev,
      currentX: clientX,
      currentY: clientY,
    }));
  }, []);

  const handleEnd = useCallback(() => {
    if (!gesture.isDragging) return;

    const deltaX = gesture.currentX - gesture.startX;
    const deltaY = gesture.currentY - gesture.startY;
    const absDeltaX = Math.abs(deltaX);
    const absDeltaY = Math.abs(deltaY);

    let direction: SwipeDirection = null;

    if (absDeltaX > threshold && absDeltaX > absDeltaY) {
      direction = deltaX > 0 ? 'right' : 'left';
    } else if (absDeltaY > threshold && absDeltaY > absDeltaX) {
      if (deltaY < 0) direction = 'up';
    }

    if (direction) {
      onSwipe(direction);
    }

    setGesture({
      startX: 0,
      startY: 0,
      currentX: 0,
      currentY: 0,
      isDragging: false,
    });
  }, [gesture, onSwipe, threshold]);

  const touchHandlers = {
    onTouchStart: (e: React.TouchEvent) => {
      const touch = e.touches[0];
      handleStart(touch.clientX, touch.clientY);
    },
    onTouchMove: (e: React.TouchEvent) => {
      if (!gesture.isDragging) return;
      const touch = e.touches[0];
      handleMove(touch.clientX, touch.clientY);
    },
    onTouchEnd: handleEnd,
  };

  const mouseHandlers = {
    onMouseDown: (e: React.MouseEvent) => {
      handleStart(e.clientX, e.clientY);
    },
    onMouseMove: (e: React.MouseEvent) => {
      if (!gesture.isDragging) return;
      handleMove(e.clientX, e.clientY);
    },
    onMouseUp: handleEnd,
    onMouseLeave: handleEnd,
  };

  const getDragOffset = () => ({
    x: gesture.isDragging ? gesture.currentX - gesture.startX : 0,
    y: gesture.isDragging ? gesture.currentY - gesture.startY : 0,
  });

  const getDragRotation = () => {
    const offset = getDragOffset();
    return offset.x * 0.1; // Rotation factor
  };

  return {
    gesture,
    touchHandlers,
    mouseHandlers,
    getDragOffset,
    getDragRotation,
  };
};