import { renderHook, act } from '@testing-library/react';
import useToggle from './index';

describe('useToggle', () => {
  it('should use default value', () => {
    const { result } = renderHook(() => useToggle(true));
    expect(result.current.value).toBe(true);
  });

  it('should use false as default value when no value provided', () => {
    const { result } = renderHook(() => useToggle());
    expect(result.current.value).toBe(false);
  });

  it('should toggle value', () => {
    const { result } = renderHook(() => useToggle(false));
    
    expect(result.current.value).toBe(false);
    
    act(() => {
      result.current.toggle();
    });
    expect(result.current.value).toBe(true);
    
    act(() => {
      result.current.toggle();
    });
    expect(result.current.value).toBe(false);
  });

  it('should set value to true', () => {
    const { result } = renderHook(() => useToggle(false));
    
    act(() => {
      result.current.setTrue();
    });
    expect(result.current.value).toBe(true);
  });

  it('should set value to false', () => {
    const { result } = renderHook(() => useToggle(true));
    
    act(() => {
      result.current.setFalse();
    });
    expect(result.current.value).toBe(false);
  });

  it('should have stable function references', () => {
    const { result, rerender } = renderHook(() => useToggle(false));
    
    const firstRender = { ...result.current };
    rerender();
    
    expect(result.current.toggle).toBe(firstRender.toggle);
    expect(result.current.setTrue).toBe(firstRender.setTrue);
    expect(result.current.setFalse).toBe(firstRender.setFalse);
  });
});