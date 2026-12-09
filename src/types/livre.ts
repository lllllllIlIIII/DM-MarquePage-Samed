export type Statut = 'A_LIRE' | 'EN_COURS' | 'LU';

export type Genre = 'ROMAN' | 'BD' | 'ESSAI' | 'SF' | 'POLAR';

export type Livre = {
  id: number;
  titre: string;
  auteur: string;
  genre: Genre;
  nbPages: number;
  statut: Statut;
  utilisateurId: number;
};
