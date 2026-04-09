import iconUrl from '../assets/logo.png';

export default function Logo() {
  return (
    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1B080A] border border-red-700/30 shadow-[0_0_20px_rgba(200,90,40,0.2)]">
      <img 
        src={iconUrl} 
        alt="Check Mate app icon" 
        className="h-full w-full object-cover filter drop-shadow-sm brightness-105 rounded-xl" 
      />
    </span>
  );
}
