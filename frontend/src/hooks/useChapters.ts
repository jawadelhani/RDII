import useData from "./useData";

export interface Chapitre {
  id: number;
  titre_id: number;
  nom: string;
}

const useChapters = (titreId: number) =>useData<Chapitre>(`/chapitres/${titreId}`);

export default useChapters;