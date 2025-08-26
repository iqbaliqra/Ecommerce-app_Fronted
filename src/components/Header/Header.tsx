// src/components/Header/Header.tsx
import React from 'react';
import TopBar from './TopBar';


const Header: React.FC = () => {
  return (
    <>
    <header className="bg-[#f5f5f5] shadow-sm">
      <TopBar />
    </header>
    </>
  );
};

export default Header;