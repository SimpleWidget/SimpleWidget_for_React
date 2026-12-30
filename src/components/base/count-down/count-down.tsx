import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useImperativeHandle,
  forwardRef,
} from 'react';
import '../../../theme/count-down.scss';

export interface CountDownProps {
  /** The countdown duration in milliseconds. */
  time?: number;
  /** The format of the rendered time, e.g. `HH:mm:ss` or `DD:HH:mm:ss`. */
  format?: string;
  autoStart?: boolean;
  onFinish?: () => void;
  onChange?: (current: number) => void;
  children?: React.ReactNode;
}

export interface CountDownInstance {
  start: () => void;
  stop: () => void;
  reset: (time?: number) => void;
}

/**
 * CountDown — counts down from `time` milliseconds.
 *
 * The `start` / `stop` / `reset` methods are exposed through a ref.
 */
const SCountDown = forwardRef<CountDownInstance, CountDownProps>(
  (
    {
      time = 0,
      format = 'HH:mm:ss',
      autoStart = true,
      onFinish,
      onChange,
      children,
    },
    ref
  ) => {
    const [currentTime, setCurrentTime] = useState(time);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const timeRef = useRef(time);
    const onFinishRef = useRef(onFinish);
    const onChangeRef = useRef(onChange);

    useEffect(() => {
      onFinishRef.current = onFinish;
      onChangeRef.current = onChange;
    }, [onFinish, onChange]);

    const formatTime = useCallback(
      (ms: number): string => {
        const totalSeconds = Math.floor(ms / 1000);
        const days = Math.floor(totalSeconds / 86400);
        const hours = Math.floor((totalSeconds % 86400) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        let result = format;
        result = result.replace('DD', String(days).padStart(2, '0'));
        result = result.replace('HH', String(hours).padStart(2, '0'));
        result = result.replace('mm', String(minutes).padStart(2, '0'));
        result = result.replace('ss', String(seconds).padStart(2, '0'));
        result = result.replace('S', String(Math.floor((ms % 1000) / 100)));

        return result;
      },
      [format]
    );

    const stop = useCallback(() => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }, []);

    const start = useCallback(() => {
      if (intervalRef.current) return;
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          const newTime = prev - 1000;
          onChangeRef.current?.(newTime);
          if (newTime <= 0) {
            stop();
            onFinishRef.current?.();
            return 0;
          }
          return newTime;
        });
      }, 1000);
    }, [stop]);

    const reset = useCallback(
      (newTime?: number) => {
        stop();
        const next = newTime ?? timeRef.current;
        timeRef.current = next;
        setCurrentTime(next);
      },
      [stop]
    );

    useImperativeHandle(ref, () => ({ start, stop, reset }), [start, stop, reset]);

    useEffect(() => {
      timeRef.current = time;
    }, [time]);

    useEffect(() => {
      if (autoStart) {
        start();
      }
      return () => stop();
    }, [autoStart, start, stop]);

    return (
      <div className="sw-count-down">
        {children ?? formatTime(currentTime)}
      </div>
    );
  }
);

SCountDown.displayName = 'SCountDown';

export default SCountDown;
