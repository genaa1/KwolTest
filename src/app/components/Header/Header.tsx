export default function Header() {
  return (
    <header className="max-w-1530 p-8 bg-[#FFFFFF]">
      <div className="flex items-center justify-between">
        <div>
          <img 
            className="w-15 h-5" 
            src="/logoK.png" 
            alt="Логотип компании" 
          />
        </div>
        <div className="flex gap-5">
          <img 
            className="w-5 h-5" 
            src="/Layout.png" 
            alt="Иконка компоновки" 
          />
          <img 
            className="w-5 h-5" 
            src="/second.png" 
            alt="Вторая иконка" 
          />
        </div>
      </div>
    </header>
  );
}