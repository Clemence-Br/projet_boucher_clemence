import { Pollution } from '../../../models/pollution';

export class AddFavorite {
  static readonly type = '[Favorites] Add';
  constructor(public readonly pollution: Pollution) {}
}

export class RemoveFavorite {
  static readonly type = '[Favorites] Remove';
  constructor(public readonly pollutionId: number | string) {}
}

export class UpdateFavorite {
  static readonly type = '[Favorites] Update';
  constructor(public readonly pollution: Pollution) {}
}

export class ToggleFavorite {
  static readonly type = '[Favorites] Toggle';
  constructor(public readonly pollution: Pollution) {}
}

export class ClearFavorites {
  static readonly type = '[Favorites] Clear';
}
