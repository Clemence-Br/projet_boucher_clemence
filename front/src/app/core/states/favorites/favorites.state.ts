import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';
import { Pollution } from '../../../models/pollution';
import {
  AddFavorite,
  ClearFavorites,
  RemoveFavorite,
  ToggleFavorite,
  UpdateFavorite,
} from './favorites.actions';

export interface FavoritesStateModel {
  items: Pollution[];
}

const sameId = (a: number | string, b: number | string): boolean => String(a) === String(b);

@State<FavoritesStateModel>({
  name: 'favorites', // doit correspondre à la clé du plugin de stockage
  defaults: { items: [] },
})
@Injectable()
export class FavoritesState {
  // ===== Sélecteurs =====
  @Selector()
  static items(state: FavoritesStateModel): Pollution[] {
    return state.items;
  }

  @Selector()
  static countFavorites(state: FavoritesStateModel): number {
    return state.items.length;
  }

  // ===== Actions =====
  @Action(AddFavorite)
  add(ctx: StateContext<FavoritesStateModel>, { pollution }: AddFavorite): void {
    const { items } = ctx.getState();
    if (items.some((p) => sameId(p.id, pollution.id))) return; // pas de doublon
    ctx.patchState({ items: [...items, pollution] });
  }

  @Action(RemoveFavorite)
  remove(ctx: StateContext<FavoritesStateModel>, { pollutionId }: RemoveFavorite): void {
    const { items } = ctx.getState();
    ctx.patchState({ items: items.filter((p) => !sameId(p.id, pollutionId)) });
  }

  @Action(UpdateFavorite)
  update(ctx: StateContext<FavoritesStateModel>, { pollution }: UpdateFavorite): void {
    const { items } = ctx.getState();
    if (!items.some((p) => sameId(p.id, pollution.id))) return;
    ctx.patchState({ items: items.map((p) => (sameId(p.id, pollution.id) ? pollution : p)) });
  }

  @Action(ToggleFavorite)
  toggle(ctx: StateContext<FavoritesStateModel>, { pollution }: ToggleFavorite): void {
    const { items } = ctx.getState();
    const exists = items.some((p) => sameId(p.id, pollution.id));
    ctx.patchState({
      items: exists ? items.filter((p) => !sameId(p.id, pollution.id)) : [...items, pollution],
    });
  }

  @Action(ClearFavorites)
  clear(ctx: StateContext<FavoritesStateModel>): void {
    ctx.patchState({ items: [] });
  }
}
