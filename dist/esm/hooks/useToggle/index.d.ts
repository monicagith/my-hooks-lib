export interface UseToggleReturn {
    value: boolean;
    toggle: () => void;
    setTrue: () => void;
    setFalse: () => void;
}
declare const useToggle: (defaultValue?: boolean) => UseToggleReturn;
export default useToggle;
