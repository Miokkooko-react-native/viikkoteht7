import { Folder } from './screenProps';

export type RootStackParamList = {
  Home: undefined;
  List: {
    folderId: string;                 // string, because we generate ID with Date.now().toString()
    folderName: string;               // display name
    folders: Folder[];                // pass current state
    setFolders: React.Dispatch<React.SetStateAction<Folder[]>>; // allow updates
  };
};