export default function ToggleSwitch({ isOn, setIsOn }) {
  const handleToggle = () => {
    setIsOn(!isOn);
  };

  return (
    <div
        
      aria-checked={isOn}
      onClick={handleToggle}
      className={`relative w-20 h-8 rounded-full px-2 flex items-center justify-between text-xs font-semibold transition-colors cursor-pointer ${
        isOn ? "bg-green-500 text-white" : "bg-gray-300 text-gray-800"
      }`}
    >
      <span className={isOn ? "opacity-100" : "opacity-0"}>On</span>
      <span className={isOn ? "opacity-0" : "opacity-100"}>Off</span>
      <span
        aria-hidden="true"
        className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow transition-transform ${
          isOn ? "translate-x-12" : "translate-x-0"
        }`}
      />
    </div>
  );
}
