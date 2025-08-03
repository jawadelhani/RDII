import useData from "./useData";

export interface Section {
  id: number;
  chapitre_id: number;
  nom: string;
  contenu: string;
}


const useSections = (chapitreId: number) =>useData<Section>(`/sections/${chapitreId}`);
export default useSections;