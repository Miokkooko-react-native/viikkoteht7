import React, { createContext, useContext, useState } from 'react';
import { Item, Folder } from '../types/screenProps';

type FolderContextType = {
    folders: Folder[];
    setFolders: React.Dispatch<React.SetStateAction<Folder[]>>;
}

const FolderContext = createContext<FolderContextType | null>(null);

export const FolderProvider = ({children}: {children: React.ReactNode}) => {
const [folders, setFolders] = useState<Folder[]>([]);
  return (
    <FolderContext.Provider value={{ folders, setFolders }}>
      {children}
    </FolderContext.Provider>
  );
};

export const useFolders = () => {
  const ctx = useContext(FolderContext);
  if (!ctx) throw new Error("useFolders must be used inside FolderProvider");
  return ctx;
};